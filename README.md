# Llave Present

Sitio de presentación y venta B2B del autenticador TOTP **Llave**, construido exclusivamente
a partir de `../llave-rs/` (app Expo/React Native + backend Rust).

- Landing comercial en español, responsive y accesible (WCAG AA).
- **Teléfono 3D interactivo** (React Three Fiber) con capturas reales de la app.
- **10 capturas completas y 7 fragmentos** reales, obtenidos ejecutando la app en web a
  390 × 844 con Playwright.
- **4 documentos PDF** generados con WeasyPrint e incrustados en la web (visor + descarga).

## Stack

- Next.js (App Router) 16 + React 19 + TypeScript estricto, export estático (`output: 'export'`).
- Tailwind CSS 4 (tokens de marca en `src/app/globals.css`), Motion (`motion/react`),
  `@react-three/fiber` + `@react-three/drei` para el 3D, `lucide-react` para iconografía.
- Fuentes self-hosted: `@fontsource-variable/inter` y `@fontsource/jetbrains-mono` (sin CDNs).
- Gestor: **pnpm**.

## Comandos

```bash
pnpm install          # dependencias del sitio
pnpm dev              # desarrollo en http://localhost:3000
pnpm build            # build de producción + export estático en ./out
pnpm typecheck        # tsc --noEmit
```

### Capturas reales de la app

Requiere la app corriendo en web (Metro en el puerto 8081):

```bash
cd ../llave-rs/app-front
pnpm web              # http://localhost:8081 (no modifica el código de la app)

cd ../../llave-present
pnpm exec playwright install chromium   # una vez
pnpm capture                            # node scripts/capture-screens.mjs
```

Salida: `public/screens/*.png`, `public/screens/fragments/*.png` y
`public/screens/manifest.json` (pantalla, ruta, fecha, viewport y notas).
La captura usa un único contexto de navegador para conservar el estado entre pantallas
y se ejecuta en modo desarrollo para que la app use su almacén de prueba en web
(`expo-secure-store` no existe en navegador).

### Documentos PDF (WeasyPrint)

```bash
bash scripts/build-docs.sh
```

Genera `public/docs/llave-{producto,seguridad,despliegue,propuesta}.pdf` desde
`docs-src/*.html` + `docs-src/doc.css` (paged media A4) y escribe
`public/docs/manifest.json` y `src/content/docs.generated.json` (páginas y tamaño que
muestra la sección Documentos). Requiere `weasyprint` (`pip install weasyprint`) y,
opcionalmente, `pdfinfo` para contar páginas.

### QA

```bash
pnpm build
# servir ./out, p. ej.:
(cd out && python3 -m http.server 4173)
node scripts/shoot-site.mjs       # capturas responsive (360/390/768/1024/1440) y overflow
node scripts/qa-interactions.mjs  # interacciones + axe-core (WCAG 2.2 AA)
```

## Estructura

```
llave-present/
├── PROMPT-INICIAL.md          # brief del proyecto
├── README.md
├── docs-src/                 # HTML/CSS de los documentos (paged media)
├── public/
│   ├── brand/                # logo y monograma propios de este sitio
│   ├── docs/                 # PDFs generados + manifest.json
│   └── screens/              # capturas reales + fragments/ + manifest.json
├── scripts/
│   ├── capture-screens.mjs   # Playwright: app web → capturas
│   ├── build-docs.sh         # WeasyPrint: HTML → PDF + manifiestos
│   ├── shoot-site.mjs        # QA responsive del sitio exportado
│   └── qa-interactions.mjs   # QA de interacción + accesibilidad (axe)
└── src/
    ├── app/                  # layout, page, globals.css
    ├── components/           # secciones + ui/ (Modal, Lightbox, TiltCard, Reveal, Logo)
    ├── content/              # site.ts (contacto y planes) y product.ts (hechos)
    └── lib/                  # utilidades
```

## Datos comerciales

El único lugar para editar contacto, navegación y planes es **`src/content/site.ts`**.
Los hechos del producto viven en `src/content/product.ts`, todos trazables a `llave-rs/`.

## Dependencias externas usadas

| Herramienta | Uso | Instalación |
|---|---|---|
| Playwright + Chromium | capturas de la app en web | `pnpm exec playwright install chromium` |
| WeasyPrint | HTML → PDF | `pip install weasyprint` |
| pdfinfo (poppler) | conteo de páginas de los PDF | opcional |
| axe-core | QA de accesibilidad | devDependency del proyecto |

## Notas

- `llave-rs/` no se modifica: solo se lee y se ejecuta la app en web. El `node_modules` de
  la app ya estaba instalado y su lockfile no cambió.
- Las capturas son de la app en ejecución, no mockups. Si una pantalla falla, se documenta
  en el manifest y no se inventa.
- Los documentos son públicos: sin credenciales, datos personales ni hallazgos de seguridad.
