import { useCallback, useRef } from 'react';

export function useMagnetic(strength = 0.24) {
  const ref = useRef(null);

  const handleMouseMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia('(pointer: coarse)').matches) return;

      const rect = el.getBoundingClientRect();
      const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
      el.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
    },
    [strength]
  );

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'translate3d(0, 0, 0)';
  }, []);

  return { ref, handleMouseMove, handleMouseLeave };
}
