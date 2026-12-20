import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { supabase } from '../supabase';

const LEGACY_DEMO_SESSION_KEY = 'nexora_admin_session_v1';

const AdminAuthContext = createContext({
  isAuthenticated: false,
  isAuthorizedAdmin: false,
  loading: true,
  adminUser: null,
  session: null,
  login: async () => ({ ok: false, error: 'Auth provider not initialized.' }),
  logout: async () => {},
});

function formatAuthError(error) {
  const message = String(error?.message || '').toLowerCase();
  if (message.includes('invalid login credentials')) {
    return 'Invalid email or password. Please check your credentials and try again.';
  }
  if (message.includes('email not confirmed')) {
    return 'Your email address has not been confirmed in Supabase Authentication yet.';
  }
  if (message.includes('too many requests') || message.includes('rate limit')) {
    return 'Too many login attempts. Please wait a moment and try again.';
  }
  if (message.includes('network') || message.includes('failed to fetch')) {
    return 'Unable to reach Supabase Authentication. Please check your connection.';
  }
  return error?.message || 'Authentication failed. Please try again.';
}

function formatAuthorizationDbError(error) {
  const code = error?.code;
  if (code === '42703') {
    return 'Admin authorization query failed: column mismatch on public.admin_users. Check the browser console for details.';
  }
  if (code === '42P01' || code === 'PGRST205') {
    return 'The public.admin_users table was not found in Supabase. Run supabase/admin_setup.sql in the SQL Editor.';
  }
  if (code === '42501') {
    return 'Permission denied while reading public.admin_users. Check GRANT SELECT and RLS policies for authenticated users.';
  }
  if (code === '42P17') {
    return 'Infinite recursion detected in an RLS policy on public.admin_users. Check the console and review your policies.';
  }
  return 'Unable to verify admin authorization in Supabase. Check the browser console for the exact error details.';
}

async function verifyAdminRecord(user) {
  if (!user?.id) {
    console.warn('[Nexora Admin Auth] Cannot verify admin record: missing user.id');
    return { ok: false, reason: 'missing_user', admin: null };
  }

  // Match the actual public.admin_users columns (user_id, email) so existing
  // tables without an optional `role` column authorize cleanly.
  const { data, error } = await supabase
    .from('admin_users')
    .select('user_id, email')
    .eq('user_id', user.id)
    .maybeSingle();

  if (error) {
    console.error('[Nexora Admin Auth] Authorization query failed on public.admin_users:', {
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
      userId: user.id,
    });
    return {
      ok: false,
      reason: 'db_error',
      error: formatAuthorizationDbError(error),
      admin: null,
    };
  }

  if (!data) {
    console.warn('[Nexora Admin Auth] Authenticated user is not present in public.admin_users:', {
      userId: user.id,
      email: user.email,
    });
    return {
      ok: false,
      reason: 'not_authorized',
      error: 'Access denied. This account is not authorized to access the admin panel.',
      admin: null,
    };
  }

  return {
    ok: true,
    admin: {
      id: user.id,
      email: data.email || user.email,
      displayName: user.user_metadata?.full_name || data.email?.split('@')[0] || 'Admin',
      role: 'Authorized Admin',
    },
  };
}

export function AdminAuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const loginInProgressRef = useRef(false);

  const clearAuthState = useCallback(() => {
    setSession(null);
    setAdminUser(null);
  }, []);

  useEffect(() => {
    // Clean up any legacy demo session key from earlier versions
    try {
      window.localStorage.removeItem(LEGACY_DEMO_SESSION_KEY);
    } catch {
      // ignore storage access errors
    }

    let active = true;

    const initializeSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (!active) return;

        if (error || !data?.session?.user) {
          clearAuthState();
          setLoading(false);
          return;
        }

        const check = await verifyAdminRecord(data.session.user);
        if (!active) return;

        if (!check.ok) {
          await supabase.auth.signOut();
          clearAuthState();
        } else {
          setSession(data.session);
          setAdminUser(check.admin);
        }
      } catch (err) {
        console.error('[Nexora Admin Auth] Session initialization failed:', err);
        if (active) clearAuthState();
      } finally {
        if (active) setLoading(false);
      }
    };

    initializeSession();

    const { data: subscriptionData } = supabase.auth.onAuthStateChange(
      async (event, nextSession) => {
        if (!active) return;

        // Avoid racing with login(), which validates admin_users and sets state itself
        if (loginInProgressRef.current) return;

        if (event === 'SIGNED_OUT' || !nextSession?.user) {
          clearAuthState();
          setLoading(false);
          return;
        }

        if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') {
          const check = await verifyAdminRecord(nextSession.user);
          if (!active) return;

          if (!check.ok) {
            await supabase.auth.signOut();
            clearAuthState();
          } else {
            setSession(nextSession);
            setAdminUser(check.admin);
          }
          setLoading(false);
        }
      }
    );

    return () => {
      active = false;
      subscriptionData?.subscription?.unsubscribe();
    };
  }, [clearAuthState]);

  const login = useCallback(
    async (email, password) => {
      const normalizedEmail = String(email || '').trim().toLowerCase();
      const rawPassword = String(password || '');

      if (!normalizedEmail || !rawPassword) {
        return { ok: false, error: 'Please enter both email address and password.' };
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }

      loginInProgressRef.current = true;
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: normalizedEmail,
          password: rawPassword,
        });

        if (error || !data?.session?.user) {
          if (error) {
            console.error('[Nexora Admin Auth] Sign-in failed:', {
              code: error.code,
              status: error.status,
              message: error.message,
            });
          }
          clearAuthState();
          return { ok: false, error: formatAuthError(error) };
        }

        const check = await verifyAdminRecord(data.session.user);
        if (!check.ok) {
          await supabase.auth.signOut();
          clearAuthState();
          return { ok: false, error: check.error };
        }

        setSession(data.session);
        setAdminUser(check.admin);
        return { ok: true, session: data.session, admin: check.admin };
      } catch (err) {
        clearAuthState();
        return { ok: false, error: formatAuthError(err) };
      } finally {
        loginInProgressRef.current = false;
      }
    },
    [clearAuthState]
  );

  const logout = useCallback(async () => {
    try {
      await supabase.auth.signOut();
    } finally {
      clearAuthState();
    }
  }, [clearAuthState]);

  const isAuthorizedAdmin = Boolean(session?.user && adminUser);

  return (
    <AdminAuthContext.Provider
      value={{
        isAuthenticated: isAuthorizedAdmin,
        isAuthorizedAdmin,
        loading,
        adminUser,
        session,
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}
