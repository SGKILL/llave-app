'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Building2,
  CreditCard,
  Landmark,
  Send,
  ShieldCheck,
  Signal,
  Smartphone,
  Wallet,
  X,
} from 'lucide-react';

/**
 * Ejemplos ilustrativos del ecosistema venezolano donde un segundo factor
 * TOTP tiene sentido. No implica afiliación ni que cada servicio emita TOTP.
 */
const services = [
  {
    name: 'Banco de Venezuela',
    tag: 'Banca en línea',
    icon: Landmark,
    body: 'En el acceso corporativo, el banco emite el secreto TOTP al enrolar el dispositivo. Llave lo cifra en el teléfono y genera el código de 6 dígitos que el servicio valida antes de autorizar la sesión o una transferencia. Sin SMS ni señal móvil.',
  },
  {
    name: 'Banesco',
    tag: 'Operaciones sensibles',
    icon: Wallet,
    body: 'Para confirmar operaciones: el portal o la app piden un código dinámico en lugar de un token físico o un SMS. El secreto vive cifrado en el teléfono del usuario y el banco solo recibe el código, nunca la semilla.',
  },
  {
    name: 'Mercantil',
    tag: 'App empresarial',
    icon: ShieldCheck,
    body: 'Segundo factor para la app de empresas: al iniciar sesión se pide el código de Llave; el backend valida TOTP con ventana de tolerancia por reloj y emite su propia sesión de corta duración.',
  },
  {
    name: 'Provincial',
    tag: 'Portal de clientes',
    icon: Building2,
    body: 'Alta del autenticador desde el portal, código en cada inicio de sesión y recuperación por respaldo cifrado si el usuario cambia de teléfono. El PIN y la semilla nunca salen del dispositivo.',
  },
  {
    name: 'BNC',
    tag: 'Administración interna',
    icon: CreditCard,
    body: 'Acceso del personal administrativo a consolas de nómina y tesorería: TOTP obligatorio además de la contraseña, con bloqueo por inactividad y anti-capturas en móvil.',
  },
  {
    name: 'Banplus',
    tag: 'Pasarela de cobro',
    icon: Send,
    body: 'Comercios que entran a la pasarela: segundo factor para retirar fondos o cambiar credenciales de cobro. El token no sale del dispositivo del operador y la sesión expira en minutos.',
  },
  {
    name: 'Pago Móvil',
    tag: 'Confirmar pagos',
    icon: Smartphone,
    body: 'El pago se confirma con un código del autenticador en lugar del SMS: el usuario abre Llave, copia los 6 dígitos y los ingresa en la app del banco. Funciona sin señal y no depende de la SIM.',
  },
  {
    name: 'Cantv',
    tag: 'Portal y soporte',
    icon: Signal,
    body: 'Acceso al portal de clientes y a las herramientas del personal de soporte: TOTP como segundo factor para cuentas internas expuestas y para técnicos que atienden desde la calle.',
  },
] as const;

const flow = [
  'El servicio emite el secreto',
  'Llave lo cifra en el dispositivo',
  'Código TOTP cada 30 s',
  'El servicio valida y autoriza',
];

export function VenezuelaScope() {
  const [selected, setSelected] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const active = selected === null ? null : services[selected];

  return (
    <div className="scope-block">
      <div className="scope-head">
        <h3>
          Pensado para <span className="ve-mark">Venezuela</span>.
        </h3>
        <p>Toca un servicio para ver el detalle</p>
      </div>

      <div className="scope-grid">
        {services.map((service, index) => {
          const Icon = service.icon;
          const isActive = selected === index;
          return (
            <button
              type="button"
              key={service.name}
              className="scope-tile"
              data-active={isActive}
              aria-expanded={isActive}
              aria-controls="scope-detail"
              onClick={() => setSelected(isActive ? null : index)}
            >
              <span className="scope-icon">
                <Icon size={21} aria-hidden="true" />
              </span>
              <span className="scope-name">{service.name}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence initial={false} mode="wait">
        {active ? (
          <motion.div
            key={active.name}
            id="scope-detail"
            className="scope-detail"
            role="region"
            aria-label={`Detalle: ${active.name}`}
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduce ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="scope-detail-inner">
              <div className="scope-detail-head">
                <span className="scope-detail-icon">
                  <active.icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h4>{active.name}</h4>
                  <span className="scope-detail-tag">{active.tag}</span>
                </div>
                <button
                  type="button"
                  className="scope-close"
                  onClick={() => setSelected(null)}
                  aria-label="Cerrar detalle"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
              <p>{active.body}</p>
              <ol className="scope-flow" aria-label="Flujo TOTP">
                {flow.map((step, index) => (
                  <li key={step}>
                    <span className="flow-index">{String(index + 1).padStart(2, '0')}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <p className="scope-note">
        Banca, pagos y telecom: donde ya usas una clave, cabe una Llave. Ejemplos ilustrativos, sin
        afiliación con las marcas mencionadas.
      </p>
    </div>
  );
}
