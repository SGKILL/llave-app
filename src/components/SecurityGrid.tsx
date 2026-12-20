import {
  Archive,
  EyeOff,
  Fingerprint,
  KeyRound,
  Layers,
  Lock,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import { securityControls } from '@/content/product';
import { Reveal } from './ui/Reveal';

const icons = {
  key: KeyRound,
  layers: Layers,
  fingerprint: Fingerprint,
  'eye-off': EyeOff,
  lock: Lock,
  archive: Archive,
  timer: Timer,
  shield: ShieldCheck,
} as const;

export function SecurityGrid() {
  return (
    <section className="section section-light" id="seguridad" aria-labelledby="seguridad-title">
      <div className="container">
        <div className="section-head">
          <Reveal className="lead-block">
            <p className="eyebrow">Seguridad</p>
            <h2 className="section-title" id="seguridad-title">
              Seguridad que puedes mostrar, no solo prometer.
            </h2>
            <p className="section-sub">
              Ocho mecanismos verificables, desde el PIN hasta la sesión del backend. Tu semilla,
              tu servidor, tus reglas.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a className="btn btn-ghost btn-sm" href="#documentos">
              Leer el documento de seguridad
            </a>
          </Reveal>
        </div>

        <div className="security-grid">
          {securityControls.map((control, index) => {
            const Icon = icons[control.icon as keyof typeof icons];
            return (
              <Reveal key={control.id} delay={(index % 4) * 0.06}>
                <article className="security-card">
                  <div className="security-icon">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <h3>{control.title}</h3>
                  <p>{control.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
