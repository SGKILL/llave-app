import {
  Building2,
  CreditCard,
  Landmark,
  Send,
  ShieldCheck,
  Signal,
  Smartphone,
  Wallet,
} from 'lucide-react';

/**
 * Ejemplos ilustrativos del ecosistema venezolano donde un segundo factor
 * TOTP tiene sentido. No implica afiliación ni que cada servicio emita TOTP.
 */
const services = [
  { name: 'Banco de Venezuela', icon: Landmark },
  { name: 'Banesco', icon: Wallet },
  { name: 'Mercantil', icon: ShieldCheck },
  { name: 'Provincial', icon: Building2 },
  { name: 'BNC', icon: CreditCard },
  { name: 'Banplus', icon: Send },
  { name: 'Pago Móvil', icon: Smartphone },
  { name: 'Cantv', icon: Signal },
] as const;

export function VenezuelaScope() {
  return (
    <div className="scope-block">
      <div className="scope-head">
        <h3>Hecho para acá: Venezuela.</h3>
        <p>Alcance ilustrativo</p>
      </div>
      <div className="scope-grid">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div className="scope-tile" key={service.name}>
              <span className="scope-icon">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="scope-name">{service.name}</span>
            </div>
          );
        })}
      </div>
      <p className="scope-note">
        Banca, pagos y telecom: donde ya usas una clave, cabe una Llave. Ejemplos ilustrativos, sin
        afiliación con las marcas mencionadas.
      </p>
    </div>
  );
}
