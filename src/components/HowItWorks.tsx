import { howItWorks } from '@/content/product';
import { asset } from '@/lib/assets';
import { Reveal } from './ui/Reveal';

export function HowItWorks() {
  return (
    <section className="section section-alt" id="como-funciona" aria-labelledby="como-title">
      <div className="container">
        <div className="section-head">
          <Reveal className="lead-block">
            <p className="eyebrow">Cómo funciona</p>
            <h2 className="section-title" id="como-title">
              Tres pasos, ninguno depende de una nube.
            </h2>
            <p className="section-sub">
              De la semilla al código verificado: todo el cálculo ocurre donde debe ocurrir.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="chip">
              <span className="dot" aria-hidden="true" />
              RFC 6238
            </span>
          </Reveal>
        </div>

        <div className="steps">
          {howItWorks.map((step, index) => (
            <Reveal key={step.id} delay={index * 0.08}>
              <article className="step">
                <div className="step-top">
                  <span className="step-num">PASO {step.num}</span>
                  <span className="step-num">/ 03</span>
                </div>
                <div>
                  <h3>{step.title}</h3>
                  <p style={{ marginTop: 8 }}>{step.body}</p>
                </div>
                <div className={`step-media${step.tall ? ' tall' : ''}`}>
                  <img src={asset(step.fragment)} alt="" loading="lazy" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
