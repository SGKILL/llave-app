import { site } from '@/content/site';
import { Logo } from './ui/Logo';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#top" aria-label="Llave, inicio">
              <Logo />
              Llave
            </a>
            <p>
              Autenticador TOTP soberano para empresas. Códigos en el dispositivo, cifrado local y
              servidor propio.
            </p>
          </div>

          <div>
            <h3>Producto</h3>
            <ul>
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Recursos</h3>
            <ul>
              <li><a href="#documentos">Dossier de producto</a></li>
              <li><a href="#documentos">Postura de seguridad</a></li>
              <li><a href="#documentos">Guía de despliegue</a></li>
              <li><a href="#documentos">Propuesta de implantación</a></li>
            </ul>
          </div>

          <div>
            <h3>Contacto</h3>
            <ul>
              <li><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>
              {site.contact.location ? <li><span className="footer-location">{site.contact.location}</span></li> : null}
              <li><a href="#planes">Solicitar propuesta</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Llave. Todos los derechos reservados.</span>
          <span className="mono">TOTP · RFC 6238 · AES-256-GCM · EdDSA</span>
          <span>Documentos públicos</span>
        </div>
      </div>
    </footer>
  );
}
