/**
 * Hechos públicos del producto, verificados contra llave-rs/.
 * Una sola fuente para el sitio y los documentos.
 */

export const heroChips = ['TOTP · RFC 6238', '100 % local', 'Respaldo cifrado', 'Servidor propio'];

export const standards = [
  'RFC 6238',
  'AES-256-GCM',
  'EdDSA / Ed25519',
  'Rust',
  'Expo / React Native',
  'SQLite WAL',
];

export const productPillars = [
  {
    id: 'sin-nube',
    num: '01',
    title: 'Sin nube ajena',
    body: 'La semilla no sale del dispositivo. El servidor es tuyo si lo quieres: on-premise o en tu propio cloud, sin proveedores de identidad extranjeros.',
    icon: 'cloud-off',
  },
  {
    id: 'boveda',
    num: '02',
    title: 'Bóveda opaca',
    body: 'Los respaldos viajan cifrados de extremo a extremo. El servidor guarda un blob que no puede leer: no tiene la clave del usuario.',
    icon: 'vault',
  },
  {
    id: 'backend',
    num: '03',
    title: 'Backend soberano en Rust',
    body: 'Axum + SQLite (WAL) + JWT EdDSA. Sesiones cortas, límites de peticiones, claves en modo 0600 y cabeceras de seguridad en cada respuesta.',
    icon: 'server',
  },
];

export const howItWorks = [
  {
    id: 'semilla',
    num: '01',
    title: 'La semilla llega una vez',
    body: 'Se escanea un QR o se pega una URI otpauth://. La semilla se guarda cifrada en el dispositivo con AES-256-GCM y una clave envuelta por el PIN.',
    fragment: '/screens/fragments/add-preview.png',
    tall: false,
  },
  {
    id: 'calculo',
    num: '02',
    title: 'El código se calcula local',
    body: 'Cada 30 segundos el dispositivo deriva un código TOTP de 6 dígitos (RFC 6238) con SHA-1, SHA-256 o SHA-512 según la cuenta. Sin red.',
    fragment: '/screens/fragments/otp-card.png',
    tall: true,
  },
  {
    id: 'verificacion',
    num: '03',
    title: 'El servicio verifica',
    body: 'Si decides tener servidor propio, valida el código, aplica límites por IP y cuenta, y emite un JWT EdDSA de vida corta. La bóveda custodia respaldos que no puede abrir.',
    fragment: '/screens/fragments/service-card.png',
    tall: false,
  },
];

export const securityControls = [
  {
    id: 'pin',
    title: 'PIN local + PBKDF2',
    body: 'El PIN de 6 dígitos deriva una clave con sal aleatoria; nunca se guarda en texto plano.',
    icon: 'key',
  },
  {
    id: 'wrapped',
    title: 'Clave de datos envuelta',
    body: 'La clave que cifra las semillas se envuelve con la clave del PIN y se borra de memoria al bloquear.',
    icon: 'layers',
  },
  {
    id: 'bio',
    title: 'Biometría opcional',
    body: 'Face ID, Touch ID o huella como atajo, respaldada por un almacén seguro autenticado. El PIN sigue siendo el respaldo.',
    icon: 'fingerprint',
  },
  {
    id: 'capture',
    title: 'Anti-capturas',
    body: 'En móvil se activa la protección del sistema contra capturas. En navegador no existe, y la interfaz lo declara.',
    icon: 'eye-off',
  },
  {
    id: 'lock',
    title: 'Bloqueo automático',
    body: 'Se bloquea al pasar a segundo plano y tras 60 s de inactividad, con pantalla de reposo.',
    icon: 'lock',
  },
  {
    id: 'backup',
    title: 'Respaldo cifrado v2',
    body: 'PBKDF2-HMAC-SHA256 con 310 000 iteraciones y sal aleatoria antes de cifrar. Importa respaldos v1.',
    icon: 'archive',
  },
  {
    id: 'jwt',
    title: 'JWT corto + rate limiting',
    body: 'Sesiones EdDSA de 300 s por defecto y ventana deslizante por IP, cuenta y global en el backend.',
    icon: 'timer',
  },
  {
    id: 'https',
    title: 'HTTPS obligatorio en producción',
    body: 'La app solo admite HTTP en localhost o red privada; el backend puede exigir HTTPS y cabeceras de seguridad.',
    icon: 'shield',
  },
];

export type Screenshot = {
  id: string;
  src: string;
  alt: string;
  caption: string;
};

export const screenshots: Screenshot[] = [
  {
    id: 'cuentas',
    src: '/screens/03-cuentas.png',
    alt: 'Pantalla de cuentas de Llave con tres códigos TOTP y contador circular',
    caption: 'Cuentas activas',
  },
  {
    id: 'unlock',
    src: '/screens/02-unlock.png',
    alt: 'Pantalla de desbloqueo de Llave con teclado numérico de seis dígitos',
    caption: 'Desbloqueo con PIN',
  },
  {
    id: 'agregar',
    src: '/screens/05-agregar.png',
    alt: 'Pantalla para agregar una cuenta TOTP con vista previa del código',
    caption: 'Alta de cuenta',
  },
  {
    id: 'tutorial',
    src: '/screens/08-tutorial.png',
    alt: 'Menú del tutorial guiado de Llave con temas y recorrido completo',
    caption: 'Tutorial guiado',
  },
  {
    id: 'ajustes',
    src: '/screens/04-ajustes.png',
    alt: 'Hoja de ajustes de Llave con reloj, apariencia, códigos y biometría',
    caption: 'Ajustes',
  },
  {
    id: 'respaldo',
    src: '/screens/07-respaldo.png',
    alt: 'Pantalla de respaldo cifrado de Llave para exportar o importar',
    caption: 'Respaldo cifrado',
  },
  {
    id: 'servicio',
    src: '/screens/06-servicio.png',
    alt: 'Pantalla de servicio soberano con la URL del servidor configurada',
    caption: 'Servicio soberano',
  },
  {
    id: 'reposo',
    src: '/screens/09-reposo.png',
    alt: 'Pantalla de reposo de Llave con reloj, frase y aviso de toque para desbloquear',
    caption: 'Reposo',
  },
  {
    id: 'vacio',
    src: '/screens/10-vacio.png',
    alt: 'Estado vacío de Llave invitando a agregar la primera cuenta TOTP',
    caption: 'Primera llave',
  },
  {
    id: 'setup',
    src: '/screens/01-setup.png',
    alt: 'Pantalla de primer inicio de Llave para crear un PIN de seis dígitos',
    caption: 'Primer inicio',
  },
];

export const fragments = {
  otpCard: '/screens/fragments/otp-card.png',
  pinpad: '/screens/fragments/pinpad.png',
  accountRow: '/screens/fragments/account-row.png',
  gradientButton: '/screens/fragments/gradient-button.png',
  settingsChips: '/screens/fragments/settings-chips.png',
  emptyCard: '/screens/fragments/vacio-card.png',
  addPreview: '/screens/fragments/add-preview.png',
};

/** Capturas que ciclan dentro del teléfono 3D. */
export const phoneScreens = [
  '/screens/03-cuentas.png',
  '/screens/02-unlock.png',
  '/screens/08-tutorial.png',
  '/screens/07-respaldo.png',
  '/screens/06-servicio.png',
];

/** Visión de producto: hacia dónde va Llave. Aspiración, no funcionalidad enviada. */
export const vision = {
  eyebrow: 'Visión',
  title: 'No memorices más claves. Lleva una Llave.',
  lead: 'Las contraseñas largas se reutilizan, se filtran y terminan anotadas en una libreta. Queremos que la gente se olvide de ellas: abres tu Llave, escribes el código que ya se está generando y entras.',
  note: 'Llave: tan importante como la Llave de tu hogar.',
  arc: [
    { label: 'Hoy', text: 'Segundo factor TOTP en tu dispositivo' },
    { label: 'Después', text: 'Menos contraseñas que recordar' },
    { label: 'Siempre', text: 'Semilla local, servidor tuyo' },
  ],
  need: 'Un segundo factor que no dependa de una nube extranjera, que funcione sin internet y que tu empresa pueda alojar en su propio país. La semilla se queda en el dispositivo; el servidor, en tus manos.',
  stats: [
    { value: 'USD 0', label: 'costo de desarrollo' },
    { value: '23 MB', label: 'peso de la app' },
    { value: '0', label: 'nubes de terceros obligatorias' },
  ],
};
