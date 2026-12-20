'use client';

import { useEffect, useRef } from 'react';

/**
 * Cursor propio con estela y efecto de click.
 * Solo en puntero fino y sin reduced-motion. Todo con transform + rAF.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduce.matches) return;

    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    let px = window.innerWidth / 2;
    let py = window.innerHeight / 2;
    let rx = px;
    let ry = py;
    let raf = 0;
    let hidden = true;

    const onMove = (event: PointerEvent) => {
      px = event.clientX;
      py = event.clientY;
      if (hidden) {
        hidden = false;
        dotRef.current?.classList.remove('is-hidden');
        ringRef.current?.classList.remove('is-hidden');
      }
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], input, textarea, select, label, summary, iframe',
      );
      const isFrame = target?.tagName === 'IFRAME';
      ringRef.current?.classList.toggle('is-active', Boolean(interactive) && !isFrame);
      if (isFrame) {
        dotRef.current?.classList.add('is-hidden');
        ringRef.current?.classList.add('is-hidden');
        hidden = true;
      }
    };

    const spawnRipple = (x: number, y: number) => {
      const ripple = document.createElement('span');
      ripple.className = 'cursor-ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    };

    const onDown = (event: PointerEvent) => {
      ringRef.current?.classList.add('is-down');
      spawnRipple(event.clientX, event.clientY);
    };
    const onUp = () => ringRef.current?.classList.remove('is-down');
    const onLeave = () => {
      dotRef.current?.classList.add('is-hidden');
      ringRef.current?.classList.add('is-hidden');
      hidden = true;
    };
    const onEnter = () => {
      dotRef.current?.classList.remove('is-hidden');
      ringRef.current?.classList.remove('is-hidden');
      hidden = false;
    };

    const loop = () => {
      rx += (px - rx) * 0.18;
      ry += (py - ry) * 0.18;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.documentElement.addEventListener('pointerenter', onEnter);

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.documentElement.removeEventListener('pointerenter', onEnter);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring is-hidden" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot is-hidden" aria-hidden="true" />
    </>
  );
}
