'use client';

import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { site } from '@/content/site';
import { heroChips } from '@/content/product';
import { asset } from '@/lib/assets';

const Phone3D = dynamic(() => import('./Phone3D'), {
  ssr: false,
  loading: () => (
    <div className="phone-stage" aria-hidden="true">
      <div className="hero-glow" />
      <div className="phone-canvas">
        <div className="phone-poster">
          <div className="phone-frame">
            <span className="phone-notch" />
            <img src={asset('/screens/03-cuentas.png')} alt="" />
          </div>
        </div>
      </div>
    </div>
  ),
});

const ease = [0.22, 1, 0.36, 1] as const;

const item = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.p className="eyebrow" {...item(0.05)}>
            Autenticador TOTP · Empresas
          </motion.p>
          <motion.h1 id="hero-title" {...item(0.12)}>
            Tu segundo factor, <span className="gold-text">bajo tu control.</span>
          </motion.h1>
          <motion.p className="hero-sub" {...item(0.2)}>
            El autenticador TOTP soberano para empresas. Tu semilla no se sube a la nube de nadie: códigos en el dispositivo, cifrado local y servidor propio si lo quieres.
          </motion.p>
          <motion.div className="hero-ctas" {...item(0.28)}>
            <a className="btn btn-primary" href={site.primaryCta.href}>
              Solicitar una demo
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href={site.secondaryCta.href}>
              Ver dossier técnico
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </motion.div>
          <motion.ul
            className="hero-chips"
            style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: 8 }}
            {...item(0.36)}
          >
            {heroChips.map((chip) => (
              <li key={chip} className="chip">
                <span className="dot" aria-hidden="true" />
                {chip}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease }}
        >
          <span className="float-pill p1">
            <span className="dot" aria-hidden="true" />
            TOTP · RFC 6238
          </span>
          <span className="float-pill p2">
            <span className="dot" aria-hidden="true" />
            Códigos sin salir del dispositivo
          </span>
          <span className="float-pill p3">
            <span className="dot" aria-hidden="true" />
            Respaldo cifrado
          </span>
          <Phone3D />
        </motion.div>

        <a className="scroll-cue" href="#producto" aria-label="Bajar a la siguiente sección">
          <span className="scroll-cue-label">Scroll</span>
          <span className="scroll-cue-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
