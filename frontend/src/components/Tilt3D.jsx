import { useEffect, useRef } from 'react';

/**
 * Cursor-driven 3D tilt with a moving light glare.
 * Writes CSS variables instead of state, so nothing re-renders while moving.
 * Disabled on touch screens and for `prefers-reduced-motion`.
 */
export default function Tilt3D({
  children,
  className = '',
  max = 9,
  baseX = 6,
  baseY = -10,
  glare = true,
  radius = 20,
}) {
  const ref = useRef(null);
  const frame = useRef(0);
  const enabled = useRef(false);

  useEffect(() => {
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    enabled.current = hover && !calm;
    if (ref.current) {
      ref.current.style.setProperty('--rx', `${baseX}deg`);
      ref.current.style.setProperty('--ry', `${baseY}deg`);
      if (!calm) ref.current.dataset.idle = 'true';
    }
    return () => cancelAnimationFrame(frame.current);
  }, [baseX, baseY]);

  const move = (event) => {
    if (!enabled.current || !ref.current) return;
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.dataset.idle = 'false';
      el.style.setProperty('--rx', `${(baseX - (py - 0.5) * max * 2).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(baseY + (px - 0.5) * max * 2).toFixed(2)}deg`);
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      el.dataset.active = 'true';
    });
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.dataset.active = 'false';
    el.dataset.idle = 'true';
    el.style.setProperty('--rx', `${baseX}deg`);
    el.style.setProperty('--ry', `${baseY}deg`);
  };

  return (
    <div
      ref={ref}
      className={`mi-scene ${className}`}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
      data-active="false"
    >
      <div className="mi-scene-inner">
        {children}
        {glare && <span className="mi-glare" style={{ borderRadius: `${radius}px` }} aria-hidden="true" />}
      </div>
    </div>
  );
}
