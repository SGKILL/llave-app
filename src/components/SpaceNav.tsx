'use client';

import { useEffect } from 'react';
import { getScrollStops, isOwnScrollable, nextStop } from '@/lib/scroll';

/**
 * Navegación por láminas con la barra espaciadora.
 * Espacio avanza a la siguiente parada; Shift+Espacio retrocede.
 * No intercepta si el foco está en un control o hay un diálogo abierto.
 */
export function SpaceNav() {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code !== 'Space' || event.altKey || event.ctrlKey || event.metaKey) return;

      const active = document.activeElement as HTMLElement | null;
      if (
        active?.closest('input, textarea, select, button, a, summary, iframe, [contenteditable="true"]') ||
        isOwnScrollable(null)
      ) {
        return;
      }

      const direction: 1 | -1 = event.shiftKey ? -1 : 1;
      const target = nextStop(getScrollStops(), window.scrollY, direction);
      event.preventDefault();

      if (target === null) {
        window.scrollTo({
          top: direction === 1 ? document.documentElement.scrollHeight : 0,
          behavior: 'smooth',
        });
        return;
      }
      window.scrollTo({ top: target, behavior: 'smooth' });
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return null;
}
