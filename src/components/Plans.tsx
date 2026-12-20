import { Check } from 'lucide-react';
import { site } from '@/content/site';
import { Reveal } from './ui/Reveal';

export function Plans() {
  return (
    <section className="section section-light" id="planes" aria-labelledby="planes-title">
      <div className="container">
        <div className="section-head">
          <Reveal className="lead-block">
            <p className="eyebrow">Planes</p>
            <h2 className="section-title" id="planes-title">
              Piloto, empresa o soberano.
            </h2>
            <p className="section-sub">
              Sin precios inventados: cada modalidad se cotiza según alcance, usuarios y soporte.
              Los datos comerciales viven en un solo archivo editable.
            </p>
          </Reveal>
        </div>

        <div className="plans-grid">
          {site.plans.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 0.08}>
              <article className={`plan${plan.featured ? ' featured' : ''}`}>
                {plan.featured ? <span className="plan-badge">Más elegido</span> : null}
                <span className="plan-name">{plan.name}</span>
                <p className="plan-price">
                  {plan.price}
                  <small>{plan.unit}</small>
                </p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  className={`btn ${plan.featured ? 'btn-primary' : 'btn-ghost'}`}
                  href={`mailto:${site.contact.email}?subject=Propuesta%20Llave%20-%20${encodeURIComponent(plan.name)}`}
                >
                  Solicitar propuesta
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
