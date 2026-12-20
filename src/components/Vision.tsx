import { vision } from '@/content/product';
import { Reveal } from './ui/Reveal';

export function Vision() {
  return (
    <section className="section vision" id="vision" aria-labelledby="vision-title">
      <div className="container vision-inner">
        <Reveal>
          <p className="eyebrow">{vision.eyebrow}</p>
          <h2 className="vision-title" id="vision-title">
            No memorices más claves.
            <br />
            <span className="gold-text">Lleva una Llave.</span>
          </h2>
          <p className="vision-lead">{vision.lead}</p>
          <p className="vision-note">{vision.note}</p>
          <ol className="vision-arc">
            {vision.arc.map((item) => (
              <li key={item.label}>
                <span className="arc-label">{item.label}</span>
                <span className="arc-text">{item.text}</span>
              </li>
            ))}
          </ol>

          <div className="vision-stats">
            {vision.stats.map((stat) => (
              <div className="vstat" key={stat.label}>
                <span className="vstat-value">{stat.value}</span>
                <span className="vstat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="vision-need">
            <span className="need-label">La necesidad que cubre</span>
            <p>{vision.need}</p>
          </div>
        </Reveal>
      </div>
      <span className="vision-glyph" aria-hidden="true">
        Llave
      </span>
    </section>
  );
}
