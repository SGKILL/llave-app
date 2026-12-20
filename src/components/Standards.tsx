import { standards } from '@/content/product';

export function Standards() {
  return (
    <div className="standards" aria-label="Estándares y tecnologías">
      <div className="standards-track">
        {[0, 1].map((copy) => (
          <div className="standards-group" key={copy} aria-hidden={copy === 1}>
            {standards.map((item) => (
              <span key={item} className="standards-item">
                <i className="sep" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
