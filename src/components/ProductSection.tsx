import { CloudOff, Database, Server } from 'lucide-react';
import { productPillars } from '@/content/product';
import { Reveal } from './ui/Reveal';
import { VenezuelaScope } from './VenezuelaScope';

const icons = {
  'cloud-off': CloudOff,
  vault: Database,
  server: Server,
} as const;

export function ProductSection() {
  return (
    <section className="section section-light" id="producto" aria-labelledby="producto-title">
      <div className="container">
        <div className="section-head">
          <Reveal className="lead-block">
            <p className="eyebrow">Producto</p>
            <h2 className="section-title" id="producto-title">
              Soberanía de verdad.
            </h2>
            <p className="section-sub">
              La semilla no sale de tu teléfono. El respaldo no se lee en tu servidor. La sesión no
              depende de un proveedor ajeno.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="chip chip-blue">
              <span className="dot" aria-hidden="true" />
              local-first
            </span>
          </Reveal>
        </div>

        <div className="product-grid">
          {productPillars.map((pillar, index) => {
            const Icon = icons[pillar.icon as keyof typeof icons];
            return (
              <Reveal key={pillar.id} delay={index * 0.08}>
                <article className="product-card">
                  <div className="product-num">
                    <span>{pillar.num}</span>
                    <span>LLAVE</span>
                  </div>
                  <div className="product-icon">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <VenezuelaScope />
      </div>
    </section>
  );
}
