import { useEffect, useRef } from 'react';

export function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let rafId = null;
    let targetX = window.innerWidth * 0.65;
    let targetY = window.innerHeight * 0.3;
    let currentX = targetX;
    let currentY = targetY;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      el.style.transform = `translate3d(${currentX - 280}px, ${currentY - 280}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '560px',
        height: '560px',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 0,
        background:
          'radial-gradient(circle, rgba(198, 243, 106, 0.10) 0%, rgba(142, 230, 193, 0.05) 38%, transparent 70%)',
        filter: 'blur(18px)',
        willChange: 'transform',
      }}
    />
  );
}
