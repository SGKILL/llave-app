/**
 * Datos comerciales y copy editable del sitio.
 * ÚNICO lugar donde se cambian contacto, planes y navegación.
 */

export const site = {
  name: 'Llave',
  tagline: 'Tu segundo factor, bajo tu control.',
  description:
    'Llave es el autenticador TOTP soberano para empresas: códigos en el dispositivo, cifrado local y servidor propio. Sin nube de terceros.',
  url: 'https://llave.example',
  contact: {
    email: 'llave.app@atomicmail.io',
    location: 'Venezuela', // opcional
    note: 'Escríbenos para agendar una demostración guiada.',
  },
  nav: [
    { label: 'Producto', href: '#producto' },
    { label: 'Seguridad', href: '#seguridad' },
    { label: 'Capturas', href: '#capturas' },
    { label: 'Documentos', href: '#documentos' },
    { label: 'Planes', href: '#planes' },
  ],
  primaryCta: {
    label: 'Solicitar demo',
    href: 'mailto:llave.app@atomicmail.io?subject=Solicitud%20de%20demo%20de%20Llave',
  },
  secondaryCta: {
    label: 'Ver dossier técnico',
    href: '#documentos',
  },
  plans: [
    {
      id: 'piloto',
      name: 'Piloto',
      price: 'A medida',
      unit: 'alcance acotado',
      featured: false,
      features: [
        'Servicio soberano en un entorno de pruebas',
        'Grupo reducido de usuarios',
        'Validación de inscripción, códigos y respaldo',
        'Documentación de producto, seguridad y despliegue',
      ],
    },
    {
      id: 'empresa',
      name: 'Empresa',
      price: 'Según alcance',
      unit: 'despliegue en producción',
      featured: true,
      features: [
        'Servicio en producción con HTTPS y red privada',
        'Bóveda de respaldos cifrados operativa',
        'Alta por oleadas y runbook de operación',
        'Soporte de despliegue acompañado',
      ],
    },
    {
      id: 'soberano',
      name: 'Soberano',
      price: 'A convenir',
      unit: 'operación y soporte',
      featured: false,
      features: [
        'Todo lo de Empresa',
        'Revisión periódica de la auditoría administrativa',
        'Rotación de tokens y respaldos del servidor',
        'Acompañamiento operativo continuo',
      ],
    },
  ],
  faq: [
    {
      q: '¿Funciona sin internet?',
      a: 'Sí. Los códigos TOTP se calculan en el dispositivo con la semilla cifrada local. El servicio soberano es opcional: solo se necesita para inscribir cuentas contra el servidor, verificar sesiones o usar la bóveda de respaldos.',
    },
    {
      q: '¿Dónde vive el servidor?',
      a: 'Donde la organización decida: on-premise, en su propio cloud o en una red privada. Llave no exige ninguna nube de terceros ni proveedor de identidad externo.',
    },
    {
      q: '¿Cómo se integra con nuestro proveedor de identidad?',
      a: 'Llave funciona como autenticador TOTP estándar (RFC 6238), así que encaja en cualquier flujo que acepte otpauth:// o un código de 6 dígitos. Además, el backend propio expone inscripción, verificación y sesión para integraciones directas.',
    },
    {
      q: '¿Qué pasa si se pierde un teléfono?',
      a: 'El contenido está cifrado con una clave envuelta por el PIN y se bloquea al perder foco o tras inactividad. El usuario puede restaurar desde su respaldo cifrado en un teléfono nuevo; sin el PIN del respaldo no hay recuperación posible, tampoco por parte del servidor.',
    },
    {
      q: '¿Los respaldos son recuperables por la empresa?',
      a: 'No. La bóveda guarda un sobre cifrado que el servidor no puede descifrar. La recuperación corresponde al usuario con su PIN. Es el compromiso deliberado del diseño local-first.',
    },
    {
      q: '¿Puedo desplegarlo on-premise?',
      a: 'Sí. El backend es un binario Rust con SQLite y variables de entorno documentadas. La guía de despliegue pública describe requisitos, arranque, bóveda y operación.',
    },
  ],
} as const;

export type Site = typeof site;
