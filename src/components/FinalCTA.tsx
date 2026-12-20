import { ArrowRight, Mail } from 'lucide-react';
import { site } from '@/content/site';
import { Reveal } from './ui/Reveal';

export function FinalCTA() {
  return (
    <section className="section section-dark" aria-labelledby="cta-title" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal>
          <div className="cta-panel">
            <div>
              <h2 id="cta-title">Pon el segundo factor donde tú decides.</h2>
              <p>
                Tu empresa no necesita otra nube: necesita su propia Llave. Demostración guiada,
                piloto o despliegue completo, con el alcance armado junto a tu equipo de TI.
              </p>
            </div>
            <div className="cta-actions">
              <a className="btn btn-dark" href={site.primaryCta.href}>
                <Mail size={16} aria-hidden="true" />
                Solicitar una demo
              </a>
              <a className="btn btn-outline-dark" href="#documentos">
                Ver documentos
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
