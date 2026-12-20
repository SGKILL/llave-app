'use client';

import { useState } from 'react';
import { screenshots, type Screenshot } from '@/content/product';
import { asset } from '@/lib/assets';
import { Lightbox } from './ui/Lightbox';
import { Reveal } from './ui/Reveal';
import { TiltCard } from './ui/TiltCard';

export function ScreenshotGallery() {
  const [active, setActive] = useState<Screenshot | null>(null);

  return (
    <section className="section section-dark" id="capturas" aria-labelledby="capturas-title">
      <div className="container">
        <div className="section-head">
          <Reveal className="lead-block">
            <p className="eyebrow">Capturas</p>
            <h2 className="section-title" id="capturas-title">
              La app real, no un mockup.
            </h2>
            <p className="section-sub">
              Diez pantallas capturadas ejecutando la app en web a 390 × 844. Toca cualquiera para
              ampliarla.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="chip">
              <span className="dot" aria-hidden="true" />
              390 × 844 · DPR 2
            </span>
          </Reveal>
        </div>

        <div className="gallery-grid">
          {screenshots.map((shot, index) => (
            <Reveal key={shot.id} delay={(index % 5) * 0.05}>
              <TiltCard max={3}>
                <button
                  type="button"
                  className="shot-card"
                  onClick={() => setActive(shot)}
                  aria-label={`Ampliar captura: ${shot.caption}`}
                >
                  <img src={asset(shot.src)} alt={shot.alt} loading="lazy" width={780} height={1688} />
                  <span className="shot-label">{shot.caption}</span>
                </button>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        src={active ? asset(active.src) : null}
        alt={active?.alt ?? ''}
        caption={active?.caption}
        onClose={() => setActive(null)}
      />
    </section>
  );
}
