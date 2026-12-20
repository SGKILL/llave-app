'use client';

import { useEffect, useState } from 'react';
import { Logo } from './ui/Logo';

/**
 * Pantalla de carga inicial.
 * Se retira sola por CSS aunque el JS no corra (fallback) y antes si el JS monta.
 */
export function Intro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 850);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`intro${done ? ' intro-done' : ''}`} aria-hidden="true">
      <div className="intro-inner">
        <div className="intro-logo">
          <Logo size={52} />
        </div>
        <span className="intro-word">LLAVE</span>
        <span className="intro-bar">
          <span />
        </span>
      </div>
    </div>
  );
}
