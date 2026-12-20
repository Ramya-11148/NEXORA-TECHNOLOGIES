import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  BRAND,
  PROJECTS as INITIAL_PROJECTS,
  SERVICES as INITIAL_SERVICES,
  TEAM as INITIAL_TEAM,
  TESTIMONIALS as INITIAL_TESTIMONIALS,
} from '../data/siteData';

const STORAGE_KEY = 'nexora_cms_data_v1';

const SERVICE_CATEGORY_MAP = {
  'mobile-app-development': 'Mobile',
  'web-app-development': 'Web',
  'ai-automation': 'AI & Data',
  'ui-ux-design': 'Design',
};

const TEAM_META_MAP = {
  'Arjun Mehta': { department: 'Leadership', email: 'arjun@nexoratech.example', socials: { linkedin: 'https://linkedin.com', github: '', twitter: 'https://x.com' } },
  'Elena Brooks': { department: 'Operations', email: 'elena@nexoratech.example', socials: { linkedin: 'https://linkedin.com', github: '', twitter: '' } },
  'Daniel Park': { department: 'Web Engineering', email: 'daniel@nexoratech.example', socials: { linkedin: 'https://linkedin.com', github: 'https://github.com', twitter: '' } },
  'Priya Nair': { department: 'Mobile Engineering', email: 'priya@nexoratech.example', socials: { linkedin: 'https://linkedin.com', github: 'https://github.com', twitter: '' } },
  'Marcus Chen': { department: 'AI & Data', email: 'marcus@nexoratech.example', socials: { linkedin: 'https://linkedin.com', github: 'https://github.com', twitter: 'https://x.com' } },
  'Sophia Patel': { department: 'Design', email: 'sophia@nexoratech.example', socials: { linkedin: 'https://linkedin.com', github: '', twitter: 'https://x.com' } },
};

function makeSlug(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `item-${Date.now()}`;
}

function buildPhoneHref(phone) {
  const cleaned = String(phone || '').replace(/[^\d+]/g, '');
  if (!cleaned) return '';
  if (cleaned.startsWith('+')) return cleaned;
  return cleaned.length === 10 ? `+91${cleaned}` : cleaned;
}

export function createDefaultData() {
  const now = new Date();
  const hoursAgo = (h) => new Date(now.getTime() - h * 3600 * 1000).toISOString();

  return {
    settings: {
      companyName: BRAND.name,
      shortName: BRAND.shortName,
      tagline: BRAND.tagline,
      logo: '',
      email: BRAND.email,
      careersEmail: BRAND.careersEmail,
      phone: BRAND.phone,
      phoneHref: BRAND.phoneHref || buildPhoneHref(BRAND.phone),
      address: BRAND.address,
      hours: BRAND.hours,
      footerDescription:
        'Forward-thinking digital engineering across mobile applications, web platforms, applied AI & automation, and human-centered UI/UX design.',
      copyrightText: `${BRAND.name}. All rights reserved.`,
      socials: {
        linkedin: 'https://linkedin.com',
        twitter: 'https://x.com',
        github: 'https://github.com',
        instagram: 'https://instagram.com',
      },
    },
    services: INITIAL_SERVICES.map((svc) => ({
      ...svc,
      category: SERVICE_CATEGORY_MAP[svc.id] || 'Digital Solutions',
      image: '',
      enabled: true,
    })),
    team: INITIAL_TEAM.map((member, index) => {
      const meta = TEAM_META_MAP[member.name] || {};
      return {
        id: `team-${makeSlug(member.name)}-${index + 1}`,
        name: member.name,
        role: member.role,
        department: meta.department || 'Engineering',
        email: meta.email || '',
        image: member.image || '',
        bio: member.bio || '',
        skills: member.skills || [],
        socials: meta.socials || { linkedin: '', github: '', twitter: '' },
      };
    }),
    projects: INITIAL_PROJECTS.map((project) => ({
      ...project,
      url: '',
    })),
    testimonials: INITIAL_TESTIMONIALS.map((item) => ({
      ...item,
      id: `test-${item.id}`,
      photo: '',
      rating: 5,
    })),
    messages: [
      {
        id: 'msg-seed-1',
        fullName: 'Vikram Subramanian',
        email: 'vikram@meridiantextiles.in',
        phone: '9842100456',
        subject: 'Custom ERP & Inventory Web App',
        message:
          'We run three textile units in Tirupur and are looking to modernize our order tracking and inventory dashboard with a fast React web application.',
        createdAt: hoursAgo(4),
        read: false,
      },
      {
        id: 'msg-seed-2',
        fullName: 'Meera Krishnan',
        email: 'meera@brightlearn.co',
        phone: '+91 97890 12345',
        subject: 'Mobile App Redesign (Flutter)',
        message:
          'Loved your portfolio showcase. We need a UI/UX overhaul and cross-platform Flutter app for our online learning startup before Q3.',
        createdAt: hoursAgo(26),
        read: false,
      },
      {
        id: 'msg-seed-3',
        fullName: 'Liam Carter',
        email: 'liam@kairoatelier.com',
        phone: '+1 415 555 0144',
        subject: 'Phase 2 AI Recommendations',
        message:
          'Following our storefront launch, we would like to discuss integrating personalized product recommendations and a support chatbot.',
        createdAt: hoursAgo(72),
        read: true,
      },
    ],
    activities: [
      {
        id: 'act-seed-1',
        action: 'Message received',
        detail: 'Vikram Subramanian submitted a contact inquiry',
        section: 'messages',
        timestamp: hoursAgo(4),
      },
      {
        id: 'act-seed-2',
        action: 'Portfolio synced',
        detail: '6 flagship projects loaded into local CMS store',
        section: 'projects',
        timestamp: hoursAgo(12),
      },
      {
        id: 'act-seed-3',
        action: 'Settings updated',
        detail: 'Tirupur, Tamil Nadu contact details configured',
        section: 'settings',
        timestamp: hoursAgo(24),
      },
      {
        id: 'act-seed-4',
        action: 'System initialized',
        detail: 'LocalStorage demo database seeded with sample content',
        section: 'dashboard',
        timestamp: hoursAgo(48),
      },
    ],
  };
}

function loadStoredData() {
  const defaults = createDefaultData();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return defaults;
    return {
      settings: {
        ...defaults.settings,
        ...(parsed.settings || {}),
        socials: {
          ...defaults.settings.socials,
          ...(parsed.settings?.socials || {}),
        },
      },
      services: Array.isArray(parsed.services) ? parsed.services : defaults.services,
      team: Array.isArray(parsed.team) ? parsed.team : defaults.team,
      projects: Array.isArray(parsed.projects) ? parsed.projects : defaults.projects,
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : defaults.testimonials,
      messages: Array.isArray(parsed.messages) ? parsed.messages : defaults.messages,
      activities: Array.isArray(parsed.activities) ? parsed.activities : defaults.activities,
    };
  } catch {
    return defaults;
  }
}

function persistData(data) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [data, setData] = useState(() => loadStoredData());

  const commit = useCallback((updater) => {
    setData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      persistData(next);
      return next;
    });
  }, []);

  const pushActivity = (activities, action, detail, section) => {
    const entry = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      action,
      detail,
      section,
      timestamp: new Date().toISOString(),
    };
    return [entry, ...(activities || [])].slice(0, 25);
  };

  // Sync changes across open browser tabs (e.g., Admin tab <-> Public site tab)
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        setData(loadStoredData());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Keep document title synced with configured company name
  useEffect(() => {
    if (data.settings?.companyName) {
      document.title = `${data.settings.companyName} — ${data.settings.tagline || 'Beyond Technology. Into Tomorrow.'}`;
    }
  }, [data.settings?.companyName, data.settings?.tagline]);

  // ---------- SERVICES ----------
  const addService = useCallback(
    (payload) => {
      const title = String(payload.title || '').trim();
      const duplicate = data.services.some(
        (s) => s.title.trim().toLowerCase() === title.toLowerCase()
      );
      if (duplicate) {
        return { ok: false, error: `A service named "${title}" already exists.` };
      }

      const idBase = makeSlug(title);
      const id = data.services.some((s) => s.id === idBase)
        ? `${idBase}-${Date.now().toString(36)}`
        : idBase;

      const items = Array.isArray(payload.items)
        ? payload.items.filter(Boolean)
        : String(payload.items || '')
            .split('\n')
            .map((v) => v.trim())
            .filter(Boolean);

      const newService = {
        id,
        number: String(data.services.length + 1).padStart(2, '0'),
        shortTitle: title.split(' ').slice(0, 2).join(' '),
        title,
        category: String(payload.category || 'Digital Solutions').trim(),
        highlight: String(payload.category || 'Digital Solutions').trim(),
        icon: payload.icon || 'Cpu',
        image: payload.image || '',
        summary: String(payload.summary || '').trim(),
        items: items.length ? items : ['Custom Architecture', 'End-to-End Delivery'],
        deliverables: Array.isArray(payload.deliverables) && payload.deliverables.length
          ? payload.deliverables
          : ['Discovery', 'Implementation', 'Launch Support'],
        metric: String(payload.metric || 'Custom Engagement').trim(),
        enabled: payload.enabled !== false,
      };

      commit((prev) => ({
        ...prev,
        services: [...prev.services, newService].map((s, i) => ({
          ...s,
          number: String(i + 1).padStart(2, '0'),
        })),
        activities: pushActivity(prev.activities, 'Service added', newService.title, 'services'),
      }));
      return { ok: true, item: newService };
    },
    [commit, data.services]
  );

  const updateService = useCallback(
    (id, payload) => {
      const title = String(payload.title || '').trim();
      const duplicate = data.services.some(
        (s) => s.id !== id && s.title.trim().toLowerCase() === title.toLowerCase()
      );
      if (duplicate) {
        return { ok: false, error: `Another service named "${title}" already exists.` };
      }

      const items = Array.isArray(payload.items)
        ? payload.items.filter(Boolean)
        : String(payload.items || '')
            .split('\n')
            .map((v) => v.trim())
            .filter(Boolean);

      commit((prev) => ({
        ...prev,
        services: prev.services.map((s) =>
          s.id === id
            ? {
                ...s,
                ...payload,
                title,
                shortTitle: title.split(' ').slice(0, 2).join(' '),
                category: String(payload.category || s.category || 'Digital Solutions').trim(),
                highlight: String(payload.category || s.highlight || 'Digital Solutions').trim(),
                summary: String(payload.summary || '').trim(),
                items: items.length ? items : s.items,
                metric: String(payload.metric || s.metric || 'Custom Engagement').trim(),
                enabled: payload.enabled !== false,
              }
            : s
        ),
        activities: pushActivity(prev.activities, 'Service updated', title, 'services'),
      }));
      return { ok: true };
    },
    [commit, data.services]
  );

  const toggleServiceStatus = useCallback(
    (id) => {
      commit((prev) => {
        const target = prev.services.find((s) => s.id === id);
        if (!target) return prev;
        const nextStatus = !target.enabled;
        return {
          ...prev,
          services: prev.services.map((s) =>
            s.id === id ? { ...s, enabled: nextStatus } : s
          ),
          activities: pushActivity(
            prev.activities,
            nextStatus ? 'Service enabled' : 'Service disabled',
            target.title,
            'services'
          ),
        };
      });
    },
    [commit]
  );

  const deleteService = useCallback(
    (id) => {
      commit((prev) => {
        const target = prev.services.find((s) => s.id === id);
        const remaining = prev.services
          .filter((s) => s.id !== id)
          .map((s, i) => ({ ...s, number: String(i + 1).padStart(2, '0') }));
        return {
          ...prev,
          services: remaining,
          activities: target
            ? pushActivity(prev.activities, 'Service deleted', target.title, 'services')
            : prev.activities,
        };
      });
    },
    [commit]
  );

  // ---------- TEAM ----------
  const addTeamMember = useCallback(
    (payload) => {
      const name = String(payload.name || '').trim();
      const email = String(payload.email || '').trim().toLowerCase();
      const duplicate = data.team.some(
        (m) =>
          (email && m.email && m.email.toLowerCase() === email) ||
          (m.name.trim().toLowerCase() === name.toLowerCase() &&
            m.role.trim().toLowerCase() === String(payload.role || '').trim().toLowerCase())
      );
      if (duplicate) {
        return { ok: false, error: 'A team member with this email or name & designation already exists.' };
      }

      const member = {
        id: `team-${makeSlug(name)}-${Date.now().toString(36)}`,
        name,
        role: String(payload.role || '').trim(),
        department: String(payload.department || 'Engineering').trim(),
        email: String(payload.email || '').trim(),
        image: payload.image || '',
        bio: String(payload.bio || '').trim(),
        skills: Array.isArray(payload.skills)
          ? payload.skills.filter(Boolean)
          : String(payload.skills || '')
              .split(',')
              .map((v) => v.trim())
              .filter(Boolean),
        socials: {
          linkedin: String(payload.socials?.linkedin || '').trim(),
          github: String(payload.socials?.github || '').trim(),
          twitter: String(payload.socials?.twitter || '').trim(),
        },
      };

      commit((prev) => ({
        ...prev,
        team: [...prev.team, member],
        activities: pushActivity(prev.activities, 'Team member added', `${member.name} (${member.role})`, 'team'),
      }));
      return { ok: true, item: member };
    },
    [commit, data.team]
  );

  const updateTeamMember = useCallback(
    (id, payload) => {
      const name = String(payload.name || '').trim();
      const email = String(payload.email || '').trim().toLowerCase();
      const duplicate = data.team.some(
        (m) => m.id !== id && email && m.email && m.email.toLowerCase() === email
      );
      if (duplicate) {
        return { ok: false, error: 'Another team member already uses this email address.' };
      }

      const skills = Array.isArray(payload.skills)
        ? payload.skills.filter(Boolean)
        : String(payload.skills || '')
            .split(',')
            .map((v) => v.trim())
            .filter(Boolean);

      commit((prev) => ({
        ...prev,
        team: prev.team.map((m) =>
          m.id === id
            ? {
                ...m,
                ...payload,
                name,
                role: String(payload.role || m.role).trim(),
                department: String(payload.department || m.department).trim(),
                email: String(payload.email || '').trim(),
                bio: String(payload.bio || '').trim(),
                skills,
                socials: {
                  linkedin: String(payload.socials?.linkedin || '').trim(),
                  github: String(payload.socials?.github || '').trim(),
                  twitter: String(payload.socials?.twitter || '').trim(),
                },
              }
            : m
        ),
        activities: pushActivity(prev.activities, 'Team member updated', name, 'team'),
      }));
      return { ok: true };
    },
    [commit, data.team]
  );

  const deleteTeamMember = useCallback(
    (id) => {
      commit((prev) => {
        const target = prev.team.find((m) => m.id === id);
        return {
          ...prev,
          team: prev.team.filter((m) => m.id !== id),
          activities: target
            ? pushActivity(prev.activities, 'Team member removed', target.name, 'team')
            : prev.activities,
        };
      });
    },
    [commit]
  );

  // ---------- PROJECTS ----------
  const addProject = useCallback(
    (payload) => {
      const title = String(payload.title || '').trim();
      const duplicate = data.projects.some(
        (p) => p.title.trim().toLowerCase() === title.toLowerCase()
      );
      if (duplicate) {
        return { ok: false, error: `A project named "${title}" already exists.` };
      }

      const tags = Array.isArray(payload.tags)
        ? payload.tags.filter(Boolean)
        : String(payload.tags || '')
            .split(',')
            .map((v) => v.trim())
            .filter(Boolean);

      const impact = Array.isArray(payload.impact)
        ? payload.impact.filter(Boolean)
        : String(payload.impact || '')
            .split(',')
            .map((v) => v.trim())
            .filter(Boolean);

      const project = {
        id: `proj-${makeSlug(title)}-${Date.now().toString(36)}`,
        title,
        category: String(payload.category || 'Web App').trim(),
        year: String(payload.year || new Date().getFullYear()).trim(),
        client: String(payload.client || 'Nexora Client').trim(),
        image: payload.image || '',
        description: String(payload.description || '').trim(),
        challenge:
          String(payload.challenge || '').trim() ||
          'Delivering a modern, scalable digital product aligned with ambitious growth goals.',
        solution:
          String(payload.solution || '').trim() ||
          'Designed and engineered an intuitive, high-performance solution using modern architecture.',
        impact: impact.length ? impact : ['Improved UX & Speed', 'Scalable Foundation', 'Launched On Schedule'],
        tags: tags.length ? tags : ['React'],
        url: String(payload.url || '').trim(),
      };

      commit((prev) => ({
        ...prev,
        projects: [project, ...prev.projects],
        activities: pushActivity(prev.activities, 'Project added', project.title, 'projects'),
      }));
      return { ok: true, item: project };
    },
    [commit, data.projects]
  );

  const updateProject = useCallback(
    (id, payload) => {
      const title = String(payload.title || '').trim();
      const duplicate = data.projects.some(
        (p) => p.id !== id && p.title.trim().toLowerCase() === title.toLowerCase()
      );
      if (duplicate) {
        return { ok: false, error: `Another project named "${title}" already exists.` };
      }

      const tags = Array.isArray(payload.tags)
        ? payload.tags.filter(Boolean)
        : String(payload.tags || '')
            .split(',')
            .map((v) => v.trim())
            .filter(Boolean);

      const impact = Array.isArray(payload.impact)
        ? payload.impact.filter(Boolean)
        : String(payload.impact || '')
            .split(',')
            .map((v) => v.trim())
            .filter(Boolean);

      commit((prev) => ({
        ...prev,
        projects: prev.projects.map((p) =>
          p.id === id
            ? {
                ...p,
                ...payload,
                title,
                category: String(payload.category || p.category).trim(),
                year: String(payload.year || p.year).trim(),
                client: String(payload.client || p.client).trim(),
                description: String(payload.description || '').trim(),
                challenge: String(payload.challenge || p.challenge).trim(),
                solution: String(payload.solution || p.solution).trim(),
                impact: impact.length ? impact : p.impact,
                tags: tags.length ? tags : p.tags,
                url: String(payload.url || '').trim(),
              }
            : p
        ),
        activities: pushActivity(prev.activities, 'Project updated', title, 'projects'),
      }));
      return { ok: true };
    },
    [commit, data.projects]
  );

  const deleteProject = useCallback(
    (id) => {
      commit((prev) => {
        const target = prev.projects.find((p) => p.id === id);
        return {
          ...prev,
          projects: prev.projects.filter((p) => p.id !== id),
          activities: target
            ? pushActivity(prev.activities, 'Project deleted', target.title, 'projects')
            : prev.activities,
        };
      });
    },
    [commit]
  );

  // ---------- TESTIMONIALS ----------
  const addTestimonial = useCallback(
    (payload) => {
      const name = String(payload.name || '').trim();
      const quote = String(payload.quote || '').trim();
      const duplicate = data.testimonials.some(
        (t) =>
          t.name.trim().toLowerCase() === name.toLowerCase() &&
          t.quote.trim().toLowerCase() === quote.toLowerCase()
      );
      if (duplicate) {
        return { ok: false, error: 'This exact testimonial already exists.' };
      }

      const item = {
        id: `test-${Date.now().toString(36)}`,
        name,
        role: String(payload.role || '').trim(),
        company: String(payload.company || '').trim(),
        photo: payload.photo || '',
        quote,
        rating: Math.min(5, Math.max(1, Number(payload.rating) || 5)),
        metric: String(payload.metric || '5-Star Partner').trim(),
      };

      commit((prev) => ({
        ...prev,
        testimonials: [item, ...prev.testimonials],
        activities: pushActivity(prev.activities, 'Testimonial added', item.name, 'testimonials'),
      }));
      return { ok: true, item };
    },
    [commit, data.testimonials]
  );

  const updateTestimonial = useCallback(
    (id, payload) => {
      const name = String(payload.name || '').trim();
      commit((prev) => ({
        ...prev,
        testimonials: prev.testimonials.map((t) =>
          t.id === id
            ? {
                ...t,
                ...payload,
                name,
                role: String(payload.role || '').trim(),
                company: String(payload.company || '').trim(),
                quote: String(payload.quote || '').trim(),
                rating: Math.min(5, Math.max(1, Number(payload.rating) || 5)),
                metric: String(payload.metric || t.metric || '5-Star Partner').trim(),
              }
            : t
        ),
        activities: pushActivity(prev.activities, 'Testimonial updated', name, 'testimonials'),
      }));
      return { ok: true };
    },
    [commit]
  );

  const deleteTestimonial = useCallback(
    (id) => {
      commit((prev) => {
        const target = prev.testimonials.find((t) => t.id === id);
        return {
          ...prev,
          testimonials: prev.testimonials.filter((t) => t.id !== id),
          activities: target
            ? pushActivity(prev.activities, 'Testimonial deleted', target.name, 'testimonials')
            : prev.activities,
        };
      });
    },
    [commit]
  );

  // ---------- CONTACT MESSAGES ----------
  const addMessage = useCallback(
    (payload) => {
      const email = String(payload.email || '').trim().toLowerCase();
      const messageText = String(payload.message || '').trim().toLowerCase();
      // Prevent accidental duplicate submissions within 2 minutes
      const duplicate = data.messages.some((m) => {
        const ageMs = Date.now() - new Date(m.createdAt).getTime();
        return (
          ageMs < 120000 &&
          m.email.toLowerCase() === email &&
          m.message.trim().toLowerCase() === messageText
        );
      });
      if (duplicate) {
        return { ok: false, error: 'You already submitted this exact message moments ago.' };
      }

      const item = {
        id: `msg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
        fullName: String(payload.fullName || '').trim(),
        email: String(payload.email || '').trim(),
        phone: String(payload.phone || '').trim(),
        subject: String(payload.subject || '').trim(),
        message: String(payload.message || '').trim(),
        createdAt: new Date().toISOString(),
        read: false,
      };

      commit((prev) => ({
        ...prev,
        messages: [item, ...prev.messages],
        activities: pushActivity(
          prev.activities,
          'New message received',
          `${item.fullName} — ${item.subject}`,
          'messages'
        ),
      }));
      return { ok: true, item };
    },
    [commit, data.messages]
  );

  const toggleMessageRead = useCallback(
    (id, nextRead) => {
      commit((prev) => {
        const target = prev.messages.find((m) => m.id === id);
        if (!target) return prev;
        const readVal = typeof nextRead === 'boolean' ? nextRead : !target.read;
        return {
          ...prev,
          messages: prev.messages.map((m) => (m.id === id ? { ...m, read: readVal } : m)),
          activities: readVal
            ? pushActivity(prev.activities, 'Message marked read', target.fullName, 'messages')
            : prev.activities,
        };
      });
    },
    [commit]
  );

  const deleteMessage = useCallback(
    (id) => {
      commit((prev) => {
        const target = prev.messages.find((m) => m.id === id);
        return {
          ...prev,
          messages: prev.messages.filter((m) => m.id !== id),
          activities: target
            ? pushActivity(prev.activities, 'Message deleted', target.fullName, 'messages')
            : prev.activities,
        };
      });
    },
    [commit]
  );

  // ---------- WEBSITE SETTINGS ----------
  const updateSettings = useCallback(
    (payload) => {
      const phone = String(payload.phone ?? data.settings.phone).trim();
      commit((prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          ...payload,
          phone,
          phoneHref: buildPhoneHref(phone),
          socials: {
            ...prev.settings.socials,
            ...(payload.socials || {}),
          },
        },
        activities: pushActivity(
          prev.activities,
          'Settings updated',
          payload.companyName || prev.settings.companyName,
          'settings'
        ),
      }));
      return { ok: true };
    },
    [commit, data.settings.phone]
  );

  const resetAllData = useCallback(() => {
    const defaults = createDefaultData();
    commit(defaults);
  }, [commit]);

  return (
    <DataContext.Provider
      value={{
        settings: data.settings,
        services: data.services,
        team: data.team,
        projects: data.projects,
        testimonials: data.testimonials,
        messages: data.messages,
        activities: data.activities,
        addService,
        updateService,
        toggleServiceStatus,
        deleteService,
        addTeamMember,
        updateTeamMember,
        deleteTeamMember,
        addProject,
        updateProject,
        deleteProject,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        addMessage,
        toggleMessageRead,
        deleteMessage,
        updateSettings,
        resetAllData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error('useData must be used inside a DataProvider');
  }
  return ctx;
}
