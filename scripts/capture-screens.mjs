#!/usr/bin/env node
/**
 * Captura reproducible de la app Llave en web (Expo) con Playwright.
 *
 * Requisitos:
 *   - Metro sirviendo la app en http://localhost:8081  (cd llave-rs/app-front && pnpm web)
 *   - pnpm exec playwright install chromium
 *
 * Salida:
 *   public/screens/*.png            pantallas completas
 *   public/screens/fragments/*.png  recortes reales de componentes
 *   public/screens/manifest.json   pantalla, ruta, fecha, viewport y notas
 */
import { chromium } from 'playwright';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';

const BASE_URL = process.env.LLAVE_WEB_URL ?? 'http://localhost:8081';
const OUT = path.resolve('public/screens');
const FRAG = path.join(OUT, 'fragments');
const VIEWPORT = { width: 390, height: 844 };

const manifest = [];
const notes = [];

async function snapshot(page, name, screen, note = '') {
  await page.waitForTimeout(350);
  const file = `${name}.png`;
  await page.screenshot({ path: path.join(OUT, file) });
  manifest.push({
    name,
    file: `screens/${file}`,
    screen,
    url: page.url(),
    capturedAt: new Date().toISOString(),
    viewport: VIEWPORT,
    notes: note,
  });
  console.log(`[screen] ${file}  ${screen}`);
}

/** Espera a que el contador TOTP de la lista esté entre 20 y 25 s restantes. */
async function waitForTotpWindow(page) {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const remaining = 30 - ((Date.now() / 1000) % 30);
    if (remaining >= 20 && remaining <= 25) return;
    await page.waitForTimeout(700);
  }
}

/** Sube desde un locator hasta el ancestro más profundo dentro de los topes. */
async function climb(locator, maxHeight = 480, maxWidthFraction = 0.98) {
  let current = locator;
  let best = locator;
  for (let depth = 0; depth < 10; depth += 1) {
    const box = await current.boundingBox().catch(() => null);
    if (!box) break;
    if (box.height > maxHeight || box.width > VIEWPORT.width * maxWidthFraction) break;
    best = current;
    current = current.locator('xpath=..');
  }
  return best;
}

async function fragment(page, name, locator, description, maxHeight = 480) {
  try {
    await locator.first().waitFor({ state: 'visible', timeout: 5000 });
    const target = await climb(locator.first(), maxHeight);
    await target.screenshot({ path: path.join(FRAG, `${name}.png`) });
    manifest.push({
      name,
      file: `screens/fragments/${name}.png`,
      screen: description,
      url: page.url(),
      capturedAt: new Date().toISOString(),
      viewport: VIEWPORT,
      fragment: true,
      notes: '',
    });
    console.log(`[frag]   fragments/${name}.png  ${description}`);
  } catch (error) {
    notes.push(`Fragmento ${name} no capturado: ${String(error).split('\n')[0]}`);
    console.log(`[frag-miss] ${name}: ${String(error).split('\n')[0]}`);
  }
}

const TOTP_URIS = [
  ['ana@acme.example', 'otpauth://totp/Acme%20Cloud:ana@acme.example?secret=JBSWY3DPEHPK3PXP&issuer=Acme%20Cloud'],
  ['ops@correo.example', 'otpauth://totp/Correo%20Demo:ops@correo.example?secret=KRSXG5CTMVRXEZLU&issuer=Correo%20Demo'],
  ['admin@vpn.example', 'otpauth://totp/VPN%20Interna:admin@vpn.example?secret=GEZDGNBVGY3TQOJQ&issuer=VPN%20Interna'],
];

async function main() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(FRAG, { recursive: true });

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    locale: 'es-VE',
  });
  const page = await context.newPage();
  page.on('pageerror', (err) => console.log('[pageerror]', err.message));

  await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 120000 });

  // 1. Creación del PIN
  await page.getByText('Crea tu PIN').waitFor({ timeout: 60000 });
  await snapshot(page, '01-setup', 'Creación de PIN (primer inicio)');
  for (const digit of '123456') await page.getByLabel(`Tecla ${digit}`).click();
  await page.getByText('Continuar').click();
  await page.getByText('Repite tu PIN').waitFor();
  for (const digit of '123456') await page.getByLabel(`Tecla ${digit}`).click();
  await page.getByText('Guardar').click();
  await page.getByLabel('Tecla 1').waitFor();

  // 2. Tutorial guiado
  await page.getByText('¿Qué quieres aprender?').waitFor({ timeout: 30000 });
  await snapshot(page, '08-tutorial', 'Tutorial guiado: menú de temas');
  await page.getByLabel('Saltar por ahora').click();

  // 3. Lista vacía
  await page.getByText('Tu primera llave').waitFor();
  await snapshot(page, '10-vacio', 'Estado vacío de la lista de cuentas');
  await fragment(page, 'vacio-card', page.getByText('Tu primera llave'), 'Tarjeta de estado vacío');

  // 4. Agregar cuentas demo
  for (const [index, [alias, uri]] of TOTP_URIS.entries()) {
    await page.getByRole('button', { name: 'Agregar cuenta' }).click();
    await page.getByText('Escanear QR').waitFor();
    await page.getByPlaceholder('Pega aquí la URI otpauth://').fill(uri);
    await page.getByText('Usar código pegado').click();
    await page.getByText('Agregar cuenta').waitFor();
    const nameInput = page.getByPlaceholder('Ej. Banco, Gmail, GitHub');
    await nameInput.fill(alias);
    if (index === 0) {
      await snapshot(page, '05-agregar', 'Alta de cuenta desde URI otpauth');
      await fragment(page, 'add-preview', page.getByText('VISTA PREVIA'), 'Vista previa del código al agregar');
    }
    await page.getByText('Guardar cuenta').click();
    await page.getByText('Mis códigos').waitFor();
  }

  // 5. Lista con 3 cuentas
  await waitForTotpWindow(page);
  await snapshot(page, '03-cuentas', 'Lista con tres cuentas y códigos TOTP activos');
  await fragment(page, 'otp-card', page.getByLabel('Copiar código'), 'Tarjeta OTP con código y contador', 460);
  await fragment(page, 'account-row', page.getByText('Acme Cloud'), 'Fila de cuenta con emisor y contador');

  // 6. Ajustes
  await page.getByRole('button', { name: 'Ajustes', exact: true }).click();
  await page.getByText('Reloj del dispositivo').waitFor();
  await snapshot(page, '04-ajustes', 'Hoja de ajustes');
  await fragment(page, 'settings-chips', page.getByText('Apariencia'), 'Chips y opciones de ajustes', 400);
  await page.getByRole('button', { name: 'Cerrar ajustes' }).click();

  // 7. Respaldo cifrado
  await page.getByRole('button', { name: 'Ajustes', exact: true }).click();
  await page.getByText('Respaldo cifrado').click();
  await page.getByText('Cómo protegemos el archivo').waitFor();
  await snapshot(page, '07-respaldo', 'Pantalla de respaldo cifrado');
  await page.getByText('Volver').first().click();
  await page.getByText('Mis códigos').waitFor();

  // 8. Servicio soberano
  await page.getByRole('button', { name: 'Ajustes', exact: true }).click();
  await page.getByText('Servicio soberano').click();
  await page.getByText('SERVIDOR', { exact: true }).waitFor();
  // Se escribe la URL sin enfocar el input: en web móvil el foco dispara auto-zoom
  // y la captura saldría ampliada y desplazada.
  await page.evaluate(() => {
    const input = document.querySelector('input[placeholder="http://192.168.1.10:8787"]');
    if (!(input instanceof HTMLInputElement)) return;
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
    setter?.call(input, 'http://192.168.1.10:8787');
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.waitForTimeout(400);
  await page.getByText('Guardar URL').click();
  // En web móvil, enfocar el input hace auto-zoom y desplaza el viewport:
  // se quita el foco y se vuelve al inicio del ScrollView antes de capturar.
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    document.querySelectorAll('div').forEach((el) => {
      if (el.scrollHeight > el.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(el).overflowY)) {
        el.scrollTop = 0;
      }
    });
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
  await snapshot(page, '06-servicio', 'Configuración del servicio soberano (URL demo)');
  await fragment(page, 'service-card', page.getByText('SERVIDOR', { exact: true }), 'Tarjeta de servidor del servicio soberano', 340);
  await page.getByText('Volver').first().click();
  await page.getByText('Mis códigos').waitFor();

  // 9. Reposo por inactividad (60 s)
  console.log('[wait] 65 s de inactividad para la pantalla de reposo…');
  await page.getByText('LLAVE EN REPOSO').waitFor({ timeout: 90000 });
  await snapshot(page, '09-reposo', 'Pantalla de reposo tras inactividad');
  await page.getByLabel('Toca para desbloquear Llave').dispatchEvent('click');

  // 10. Desbloqueo con pinpad
  await page.getByText('Llave', { exact: true }).waitFor();
  await page.getByLabel('Tecla 1').waitFor();
  await snapshot(page, '02-unlock', 'Desbloqueo con PIN');
  await fragment(page, 'pinpad', page.getByLabel('Tecla 5'), 'Teclado numérico (pinpad)', 420);

  // Fragments extra: botón degradado en la pantalla de desbloqueo no aplica;
  // se captura el botón primario del alta de cuenta antes de guardar.
  await page.getByLabel('Tecla 1').click();
  await page.getByLabel('Tecla 2').click();
  await page.getByLabel('Tecla 3').click();
  await page.getByLabel('Tecla 4').click();
  await page.getByLabel('Tecla 5').click();
  await page.getByLabel('Tecla 6').click();
  await page.getByText('Desbloquear').click();
  await page.getByText('Mis códigos').waitFor({ timeout: 15000 });

  // Fragmento del botón degradado: abrir alta y recortar el botón Guardar.
  // La barra fija inferior queda debajo de las tarjetas en el hit-test del navegador;
  // se despacha el click directamente al botón.
  await page.getByRole('button', { name: 'Agregar cuenta' }).dispatchEvent('click');
  await page.getByPlaceholder('Pega aquí la URI otpauth://').fill(TOTP_URIS[0][1]);
  await page.getByText('Usar código pegado').click();
  await page.getByText('Guardar cuenta').waitFor();
  await fragment(page, 'gradient-button', page.getByText('Guardar cuenta'), 'Botón degradado primario', 120);
  await page.getByText('Volver').first().click();
  await page.getByText('Mis códigos').waitFor();

  await writeFile(
    path.join(OUT, 'manifest.json'),
    JSON.stringify({ generatedAt: new Date().toISOString(), baseUrl: BASE_URL, viewport: VIEWPORT, entries: manifest, notes }, null, 2),
  );

  const full = manifest.filter((m) => !m.fragment).length;
  const frags = manifest.filter((m) => m.fragment).length;
  console.log(`\nHecho: ${full} pantallas, ${frags} fragmentos. Notas: ${notes.length}`);
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
