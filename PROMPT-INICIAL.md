# PROMPT MAESTRO — llave-present

## 0. Rol y misión

Actúa como ingeniero de producto y frontend senior, con criterio de diseño y de seguridad, trabajando dentro de `/home/sigkill/Llave`.

Construye `llave-present/`: una web de presentación y venta B2B del autenticador TOTP **Llave**, basada **exclusivamente** en el proyecto `llave-rs/`. La web debe incluir:

1. Un **teléfono 3D interactivo** que muestra capturas reales de la interfaz de Llave (pantallas completas y pedazos de la UI).
2. **Capturas reales** obtenidas ejecutando la app en web a dimensiones de teléfono (nada de mockups dibujados a mano ni capturas del APK).
3. **Documentos formales** generados con **WeasyPrint** e incrustados en la web (visor + descarga), con información pública que una empresa pueda y deba conocer.
4. Diseño **responsive**, accesible, con **paleta de marca**, **transiciones suaves** y calidad visual de landing comercial (para vender a una empresa, no para una charla).

No es una demo: es el sitio completo con capturas reales, PDFs reales y build de producción que pasa.

---

## 1. Fuente de verdad y reglas duras

- **Única fuente de información del producto: `llave-rs/`** (`app-front/`, `backend-rust/`, `README.md` y READMEs internos). Léela antes de escribir contenido.
- **No modifiques** `llave-rs/`, `llave/`, `nxkern-llave/`, `llave-presentacion/` ni `base.apk`. Solo lees y ejecutas comandos que no muten esos árboles (instalar dependencias de la app se permite porque es necesario para correrla en web; si algún lockfile cambia, revierte o documenta).
- `llave-presentacion/` es un proyecto anterior sin relación: **no copies nada de ahí**; ni código, ni estilos, ni componentes. Se construye todo nuevo desde cero.
- **No inventes funcionalidades.** Cada afirmación del sitio y de los documentos debe ser trazable al código o a los READMEs de `llave-rs`. Si algo no se puede verificar, no se publica.
- Nada de secretos, tokens, claves, rutas privadas, datos personales ni hallazgos de seguridad en los documentos públicos. Ver §9.
- El contenido del sitio y de los documentos va **en español** (neutro, profesional). El código y los comentarios técnicos pueden ir en inglés o español, consistente.

---

## 2. Hechos verificados del producto (punto de partida)

Confírmalos leyendo el código antes de publicarlos; si algo no coincide, manda el código.

- Autenticador **TOTP (RFC 6238)**: códigos de 6 dígitos, período 30 s, algoritmo/dígitos/período configurables por cuenta, contador circular y copia al portapapeles.
- Cuentas organizadas por emisor con iconos/temas propios; español; tema claro y oscuro; tutorial guiado; escala de tipografía accesible.
- **Soberano**: sin nube ni proveedores de identidad extranjeros. Servidor propio y **bóveda de respaldos opaca**.
- **Backend propio en Rust** (`backend-rust/`): Axum, SQLite (WAL), JWT **EdDSA (Ed25519)**, TOTP, AES-256-GCM, rate limiting por ventana deslizante, errores tipados, claves en modo 0600, cabeceras de seguridad, HTTPS opcionalmente obligatorio, bóveda de respaldos con límite de tamaño.
- **Front Expo/React Native** con criptografía local (`@noble/hashes`, `@noble/ciphers`): PIN local (PBKDF2), clave de datos envuelta por el PIN, biometría opcional con SecureStore autenticado, bloqueo por inactividad (60 s) y al pasar a segundo plano, protección anti-capturas, respaldo cifrado (v2 con PBKDF2-HMAC-SHA256 310 000 iteraciones; importa v1), PIN de 6 dígitos con migración, pantalla de reposo.
- Variables y arquitectura públicas del backend documentadas en `backend-rust/README.md`.

---

## 3. Entorno: inspecciona antes de asumir

Ejecuta y anota versiones reales:

```bash
node -v; pnpm -v; python3 -V; pip3 --version
weasyprint --version || true
which chromium chromium-browser google-chrome || true
cd /home/sigkill/Llave && ls
```

- Si falta una herramienta: instálala dentro del proyecto o en un venv (`python3 -m venv .venv-docs`), nunca asumas sudo. Documenta lo que instales en `llave-present/README.md`.
- No hay red garantizada: si `pnpm install` o `pip install` fallan por red, reporta el error exacto y usa lo que ya esté disponible en el entorno.

---

## 4. Estructura objetivo

```
llave-present/
├── PROMPT-INICIAL.md          # este prompt
├── README.md                  # cómo correr, capturar y compilar documentos
├── package.json
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── src/
│   ├── app/
│   │   ├── layout.tsx          # metadata es, fuentes locales, providers
│   │   ├── page.tsx            # landing completa
│   │   └── globals.css         # tokens, base, utilidades
│   ├── components/
│   │   ├── Nav.tsx
│   │   ├── Hero.tsx
│   │   ├── Phone3D.tsx         # canvas R3F + fallback
│   │   ├── ProductSection.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── SecurityGrid.tsx
│   │   ├── ScreenshotGallery.tsx
│   │   ├── DocumentsSection.tsx
│   │   ├── Plans.tsx
│   │   ├── FAQ.tsx
│   │   ├── FinalCTA.tsx
│   │   ├── Footer.tsx
│   │   └── ui/                # TiltCard, Reveal, Lightbox, Badge...
│   ├── content/
│   │   ├── site.ts            # contacto, planes, navegación, copy editable
│   │   └── product.ts         # hechos públicos del producto (una sola fuente)
│   └── lib/
├── public/
│   ├── screens/              # capturas reales (PNG/WebP)
│   │   └── fragments/
│   ├── docs/                 # PDFs generados por WeasyPrint
│   └── brand/                # logo/monograma propio (no tocar assets de llave-rs)
├── docs-src/
│   ├── doc.css               # estilos paged-media A4
│   ├── producto.html
│   ├── seguridad.html
│   ├── despliegue.html
│   └── propuesta.html
├── scripts/
│   ├── capture-screens.mjs    # Playwright: app web → capturas
│   └── build-docs.sh         # WeasyPrint: HTML → PDF
```

---

## 5. Fase A — Correr la app en web y capturar

### 5.1 Levantar la app

```bash
cd /home/sigkill/Llave/llave-rs/app-front
pnpm install
pnpm web    # Metro en http://localhost:8081 (puerto por defecto de Expo)
```

- Espera a que compile y sirva. Si el puerto cambia, usa el que reporte Metro.
- Nota conocida: en web, `expo-secure-store` no existe en producción, pero en desarrollo la app cae a un almacén de prueba (mira `src/storage/storage.ts`). Por eso se captura en modo desarrollo, sin tocar el código de la app.
- No modifiques la app para las capturas. Si algo no funciona en web (cámara/QR), no lo fuerces: documenta por qué y captura lo que sí existe.

### 5.2 Script de captura reproducible

Crea `scripts/capture-screens.mjs` con **Playwright** (devDependency dentro de `llave-present`; `pnpm exec playwright install chromium` si hace falta).

Configuración: `viewport 390×844`, `deviceScaleFactor 2`, `isMobile true`, `hasTouch true`, `locale 'es-VE'`, un único `browserContext` para conservar estado entre capturas.

Guion (adáptalo a la UI real leyendo las pantallas; usa roles/textos accesibles en español, no coordenadas a ciegas):

1. Abrir `http://localhost:8081` → pantalla de creación de PIN. Escribir `123456` y confirmar. Captura `01-setup.png`.
2. Tutorial guiado: capturar `08-tutorial.png`; luego saltarlo.
3. Lista vacía: `10-vacio.png`.
4. Agregar 3 cuentas demo desde "Agregar cuenta" pegando URIs `otpauth://totp/...` con secretos de prueba (p. ej. `JBSWY3DPEHPK3PXP`) y emisores ficticios ("Acme Cloud", "Correo Demo", "VPN Interna"). Captura `05-agregar.png`.
5. Lista con 3 cuentas (códigos y contador visibles): `03-cuentas.png`.
6. Hoja de ajustes: `04-ajustes.png`.
7. Respaldo: `07-respaldo.png`.
8. Servicio soberano: `06-servicio.png` (URL demo `http://192.168.1.10:8787`, sin tokens reales).
9. Bloquear la app y capturar desbloqueo con pinpad: `02-unlock.png`.
10. Reposo (si es accesible desde la UI): `09-reposo.png`.

Reglas de captura:

- Espera fuentes y estabilidad visual. Para el contador TOTP, captura cuando queden entre ~20 y ~25 s, o congela el reloj con la API de clock de Playwright si no rompe los timers.
- Nombres kebab-case; genera `public/screens/manifest.json` con pantalla, ruta, fecha, viewport y notas.
- **Fragmentos**: recorta elementos reales con `locator.screenshot()` a `public/screens/fragments/`: tarjeta OTP, pinpad, botón degradado, fila de cuenta con contador, chips de ajustes. Mínimo 6 fragmentos. Son los que van dentro del teléfono 3D.
- Fallo real de una pantalla: se documenta en el manifest y se sigue; nunca se inventa la captura.

Mínimos aceptables: **≥ 7 pantallas completas y ≥ 6 fragmentos**, todos PNG reales de la app corriendo.

---

## 6. Fase B — El sitio

### 6.1 Stack

- **Next.js** (App Router) + TypeScript estricto, o React 19 + Vite si el entorno hace inviable Next; decide y documenta. React 19, Tailwind CSS 4 (tema con tokens en CSS), Motion (`motion/react`), `@react-three/fiber` + `@react-three/drei` para el 3D, `lucide-react` para iconografía.
- Gestor: **pnpm**. Fuentes **self-hosted** (`@fontsource-variable/inter`, `@fontsource/jetbrains-mono`), sin CDNs en runtime.
- Sin backend propio para la web: CTAs con `mailto:` o enlaces; nada de analytics invasivo. Sitio estático exportable.

### 6.2 Paleta (tomada de `app-front/src/theme/tokens.ts`)

Modo oscuro base con secciones claras:

- Noche `#05080F`, azul noche `#0A1224`, superficie `#0F1A30` / `#14213D`
- Oro marca `#FFCE00` → `#FFA800` (bandera)
- Azul bandera `#2F6BFF` (acciones), rojo bandera `#FF4D5E` (solo alertas, uso mínimo)
- Texto `#F7F9FC`, secundario `#9FADC7`, tenue `#6D7C99`
- Modo claro: fondo `#F7F9FC`, texto `#0C1526`, azul `#0E4DB8`, oro solo como acento.

Contraste AA mínimo en todo texto.

### 6.3 Tipografía y layout

- Titulares: Inter Variable, pesos 600–700, tracking negativo, tamaños fluidos con `clamp()`; mono (JetBrains Mono) para códigos, chips y datos técnicos.
- Layout de 12 columnas, contenedor máximo ~1200 px, mucho aire, divisores sutiles, radios 16–28 px, sombras suaves (sin desenfoques gigantes que maten FPS).

### 6.4 Secciones de la landing

1. **Nav** fija con blur ligero: logo/monograma Llave propio, enlaces (Producto, Seguridad, Capturas, Documentos, Planes), CTA "Solicitar demo".
2. **Hero**: teléfono 3D a la derecha, titular grande a la izquierda.
   - H1 de ejemplo: "Tu segundo factor, bajo tu control."
   - Sub: "Llave es el autenticador TOTP soberano para empresas: códigos en el dispositivo, cifrado local y servidor propio. Sin nube de terceros."
   - CTAs: "Solicitar una demo" (primaria) y "Ver dossier técnico" (secundaria, baja a Documentos).
   - Chips: `TOTP · RFC 6238`, `100 % local`, `Respaldo cifrado`, `Servidor propio`.
   - Alrededor del teléfono, tarjetas flotantes con fragmentos reales de la UI (como en las referencias visuales: teléfono flotante centrado, titular partido en los márgenes, etiquetas pequeñas tipo pill).
3. **Franja de estándares**: RFC 6238, AES-256-GCM, EdDSA/Ed25519, Rust, Expo/React Native. Sin logos de clientes falsos.
4. **Producto** ("Soberanía de verdad"): 3 tarjetas grandes:
   - "Sin nube ajena" — la semilla no sale del dispositivo; el servidor es tuyo si lo quieres.
   - "Bóveda opaca" — los respaldos viajan cifrados; el servidor guarda un blob que no puede leer.
   - "Backend soberano en Rust" — Axum + SQLite + JWT EdDSA; despliegue on-premise o en tu propio cloud.
5. **Cómo funciona**: 3 pasos con fragmentos reales (semilla → cálculo local cada 30 s → verificación del servicio), con pequeñas capturas recortadas dentro de tarjetas.
6. **Seguridad**: grid de 6–8 controles tomados de llave-rs: PIN local + PBKDF2, clave de datos envuelta, biometría opcional, anti-capturas, bloqueo por inactividad/segundo plano, respaldo cifrado v2, JWT corto + rate limiting en el backend, HTTPS obligatorio en producción. Cada tarjeta: título, una frase, icono.
7. **Capturas**: galería real con las pantallas completas (componentes React con tilt en hover y lightbox accesible). Es la prueba visual de que todo es real.
8. **Documentos**: 4 tarjetas con título, resumen, páginas y peso; botón "Abrir" (modal con iframe del PDF) y "Descargar".
9. **Planes**: 3 tarjetas (Piloto, Empresa, Soberano) con features concretas y CTA "Solicitar propuesta". Sin precios inventados: "A medida" o el campo que definas en `content/site.ts`.
10. **FAQ** de 5–6 preguntas B2B (¿funciona sin internet?, ¿dónde vive el servidor?, ¿cómo se integra con nuestro proveedor de identidad?, ¿qué pasa si se pierde un teléfono?, ¿los respaldos son recuperables?, ¿puedo desplegarlo on-premise?).
11. **CTA final** + **Footer** (marca, navegación, contacto centralizado, nota de que los documentos son públicos, copyright).

### 6.5 Movimiento

- Reveals por sección con `whileInView` (opacidad + translateY 16–24 px, 0.5–0.7 s, ease `[0.22, 1, 0.36, 1]`).
- Microinteracciones: hover en tarjetas (tilt 2–4°, elevación), botones con brillo suave, subrayados que crecen.
- Transiciones continuas solo en transform/opacity. Respeta `prefers-reduced-motion`: sin animaciones automáticas, todo estático usable.

### 6.6 Responsive

Rompe bien en 360, 390, 768, 1024 y 1440 px. En móvil: teléfono 3D más corto (o poster), tarjetas a una columna, nav con menú, sin scroll horizontal, tipografía fluida.

### 6.7 Accesibilidad

Contraste AA, foco visible, alt real en capturas ("Pantalla de cuentas de Llave con tres códigos TOTP"), canvas con `aria-label` y descripción textual alternativa, lightbox con foco atrapado y cierre con Escape, nav por teclado, jerarquía de headings correcta, `lang="es"`.

---

## 7. Fase C — Teléfono 3D

Componente `Phone3D.tsx` con **React Three Fiber**:

- `Canvas` con `dpr={[1, 2]}`, cámara `fov 32–38`, posición `[0, 0, 6]`, tono `ACESFilmic`, sin sombras caras.
- **Cuerpo**: `RoundedBox` (~2.1 × 4.4 × 0.22, radius 0.22) en gris titanio (`#10141d`, metalness 0.85, roughness 0.3), bisel interior y botón lateral.
- **Pantalla**: plano ligeramente embebido con la captura como textura (`useTexture`), material emisivo para que se lea nítida; máscara de esquinas redondeadas.
- **Ciclo**: rota entre 4–6 capturas cada ~4 s con un fade breve (opacidad), precargando todas las texturas (`useTexture.preload`) para que no parpadee.
- **Pedazos de UI**: dos paneles de vidrio flotantes a los lados (uno a cada lado, en 3D real) con fragmentos capturados (tarjeta OTP y pinpad), estilo referencia visual. En móvil se ocultan.
- **Animación**: rotación automática suave (±10° en Y), parallax con el puntero limitado a ±6°, flotación sutil. Nada de giros bruscos.
- **Rendimiento**: lazy load con `next/dynamic` (`ssr: false`), poster estático con marco CSS de teléfono hasta que monte, pausa fuera del viewport, DPR limitado, sin post-proceso pesado.
- **Fallback**: `prefers-reduced-motion` → sin rotación automática; WebGL no disponible → imagen estática con marco de teléfono.
- Textos flotantes HTML alrededor: "TOTP · RFC 6238", "Códigos sin salir del dispositivo", "Respaldo cifrado".

---

## 8. Fase D — Documentos con WeasyPrint

Sección Documentos de la web = PDFs reales generados desde HTML/CSS (`docs-src/`) con **WeasyPrint** en `scripts/build-docs.sh`. Formato A4, portada, índice, tipografía profesional (serif para titulares si aplica), tablas limpias, acentos de marca, encabezado/pie con numeración ("Llave · Documento público · p. X de Y").

Contenido **público y apto para una empresa**: nada de vulnerabilidades, tokens, rutas internas, claves, datos personales ni hallazgos de auditoría. Todo sale de `llave-rs` y es información que puede circular.

### 8.1 `producto.html` → `public/docs/llave-producto.pdf` (6–8 páginas)

Portada; resumen ejecutivo; qué es Llave; capacidades del autenticador; experiencia de uso (con capturas); plataformas y despliegue; casos de uso para empresa (accesos internos, VPN, paneles de administración, cumplimiento de 2FA); contacto.

### 8.2 `seguridad.html` → `public/docs/llave-seguridad.pdf` (6–8 páginas)

Postura de seguridad pública: modelo de confianza (local-first), cifrado en reposo AES-256-GCM, PIN + PBKDF2, clave de datos envuelta, biometría opcional, bloqueo, anti-capturas, respaldo cifrado, bóveda opaca (el servidor no ve el contenido), JWT EdDSA de vida corta, rate limiting, HTTPS. Secciones: "Qué protege", "Qué no promete" (honestidad: si el dispositivo está comprometido, no hay magia), "Buenas prácticas de despliegue". Sin CVEs ni detalles internos de explotación.

### 8.3 `despliegue.html` → `public/docs/llave-despliegue.pdf` (5–7 páginas)

Guía pública: requisitos del backend (Rust, SQLite), variables de entorno documentadas en el README público (sin valores secretos), arranque del servicio, conexión de la app vía QR/servicio soberano, respaldos, límites y recomendaciones de red (HTTPS, red privada), operación.

### 8.4 `propuesta.html` → `public/docs/llave-propuesta.pdf` (4–6 páginas)

Documento comercial formal: para quién es, alcance de una implantación, fases (piloto, despliegue, soporte), entregables, lo que necesita el cliente, siguiente paso. Sin precios inventados: campos "A convenir" o "según alcance".

Build:

```bash
cd llave-present
bash scripts/build-docs.sh   # requiere weasyprint
```

Verifica cada PDF (magic `%PDF`, tamaño > 0 y páginas con `pdfinfo` si existe). En la web: tarjetas con visor modal (`iframe`) y descarga directa.

---

## 9. Copy y datos

- Español neutro, tono B2B: sobrio, técnico, seguro; frases cortas; beneficios antes que features; nada de hype vacío ni emojis.
- **Prohibido inventar**: clientes, testimonios, certificaciones (ISO/SOC 2), métricas de rendimiento no medidas, precios, oficinas, personas o correos reales.
- Único punto de contacto y datos comerciales: `src/content/site.ts` (email genérico tipo `ventas@llave.example`, ubicación opcional vacía). El README explica que es el único lugar a editar. Sin datos personales.
- Los documentos llevan la nota "Documento público".

---

## 10. Calidad y verificación final

- `pnpm exec tsc --noEmit`, lint y `pnpm build` pasan limpios.
- Sin `TODO`, sin stubs, sin "lo demás igual": cada sección completa y con contenido real.
- Capturas: existen en `public/screens/` (≥ 7 completas, ≥ 6 fragmentos), se ven en la web y dentro del 3D.
- PDFs: 4 archivos en `public/docs/`, abren y se ven desde la web.
- La 3D monta sin errores de consola y sin texturas rotas; fallback funciona.
- Responsive verificado a 360/390/768/1024/1440; sin scroll horizontal.
- A11y: contraste, foco, teclado, alt, reduced-motion.
- `llave-rs/` intacto (verifica con `git status` si existe git, o compara mtimes/hashes de los archivos que tocaste; no debe haber cambios).
- Lee y cierra con un `README.md` en `llave-present/` que explique: `pnpm dev`, `pnpm build`, `pnpm capture`, `bash scripts/build-docs.sh` y las dependencias externas usadas.

---

## 11. Cómo trabajar

1. Inspecciona → levanta la app → captura → diseña → 3D → documentos → QA. Verifica cada fase antes de la siguiente.
2. Si algo es ambiguo, elige la interpretación más útil, escribe una línea `Read as: ...` y sigue. No preguntes.
3. Si una herramienta falta, instálala o reemplázala por una equivalente documentando el motivo. Nunca entregues "no se pudo" sin evidencia del intento y el error exacto.
4. Entrega completa en la medida de lo posible; si el contexto se agota, divide en unidades completas y di "continúa" exactamente donde sigue el trabajo, sin perder estados.
5. Al final, reporta: árbol de archivos creados, capturas con sus nombres, PDFs con páginas, comandos ejecutados, qué quedó pendiente (si algo), y el resultado de la checklist de §10.
