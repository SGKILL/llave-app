'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { site } from '@/content/site';
import { Logo } from './ui/Logo';
import { ClickSound } from './ClickSound';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className="nav" data-scrolled={scrolled}>
        <div className="container nav-inner">
          <a className="brand" href="#top" aria-label="Llave, inicio">
            <Logo />
            Llave
          </a>

          <nav aria-label="Navegación principal">
            <ul className="nav-links">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <ClickSound />
            <a className="btn btn-primary btn-sm" href={site.primaryCta.href}>
              {site.primaryCta.label}
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="nav-mobile"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <nav className="nav-mobile" id="nav-mobile" aria-label="Navegación móvil">
          <ul>
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary" href={site.primaryCta.href} onClick={() => setOpen(false)}>
            {site.primaryCta.label}
          </a>
        </nav>
      ) : null}
    </>
  );
}
