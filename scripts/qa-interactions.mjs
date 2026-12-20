import { chromium } from 'playwright';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const URL = process.env.URL ?? 'http://localhost:4173/';

const browser = await chromium.launch();
const results = [];

async function runAxe(page, label) {
  await page.addScriptTag({ path: axePath });
  const report = await page.evaluate(async () => {
    return await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] },
    });
  });
  const violations = report.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    nodes: v.nodes.slice(0, 4).map((n) => n.target.join(' ')),
  }));
  results.push({ label, violations });
  console.log(`axe ${label}: ${violations.length} violaciones`);
  for (const v of violations) console.log(' -', v.id, v.impact, v.help, '::', v.nodes.join(' | '));
}

// ---------- desktop: interacciones + axe ----------
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 960 } });
  const page = await context.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  await runAxe(page, 'desktop');

  // Lightbox de la galería
  const shot = page.locator('.shot-card').first();
  await shot.scrollIntoViewIfNeeded();
  await shot.click();
  await page.locator('.lightbox-shell').waitFor();
  const focusInModal = await page.evaluate(() => document.activeElement?.closest('.lightbox-shell') !== null);
  console.log('lightbox abre:', true, '· foco dentro:', focusInModal);
  await page.keyboard.press('Escape');
  await page.locator('.lightbox-shell').waitFor({ state: 'detached' });
  console.log('lightbox cierra con Escape: true');

  // Visor de documentos
  const openBtn = page.getByRole('button', { name: 'Abrir' }).first();
  await openBtn.scrollIntoViewIfNeeded();
  await openBtn.click();
  await page.locator('.modal-shell iframe').waitFor();
  const src = await page.locator('.modal-shell iframe').getAttribute('src');
  console.log('visor PDF iframe src:', src);
  await page.getByLabel('Cerrar visor').click();
  await page.locator('.modal-shell').waitFor({ state: 'detached' });

  // FAQ
  const faqButtons = page.locator('.faq-q');
  await faqButtons.nth(1).scrollIntoViewIfNeeded();
  await faqButtons.nth(1).click();
  console.log('faq segundo abierto:', await faqButtons.nth(1).getAttribute('aria-expanded'));

  // Nav ancla
  await page.getByRole('link', { name: 'Seguridad', exact: true }).first().click();
  await page.waitForTimeout(900);
  const hash = await page.evaluate(() => window.location.hash);
  console.log('nav ancla →', hash);

  // ---------- nuevas capas dinámicas ----------
  const page2 = await context.newPage();
  await page2.goto(URL, { waitUntil: 'networkidle' });
  // Pantalla de carga: presente al inicio y oculta después
  const introVisible = await page2.evaluate(() => {
    const el = document.querySelector('.intro');
    return el ? getComputedStyle(el).visibility : 'missing';
  });
  await page2.waitForTimeout(1800);
  const introAfter = await page2.evaluate(() => {
    const el = document.querySelector('.intro');
    return el ? getComputedStyle(el).visibility : 'missing';
  });
  console.log('intro visible al cargar:', introVisible, '· luego:', introAfter);

  // Scroll snap entre láminas
  console.log('scroll-snap-type:', await page2.evaluate(() => getComputedStyle(document.documentElement).scrollSnapType));

  // Marquee de estándares
  console.log('marquee animation:', await page2.evaluate(() => getComputedStyle(document.querySelector('.standards-track')).animationName));

  // Cursor propio + ripple de click
  await page2.mouse.move(640, 420);
  await page2.waitForTimeout(250);
  console.log('cursor propio activo:', await page2.evaluate(() => document.documentElement.classList.contains('has-custom-cursor') && !document.querySelector('.cursor-dot').classList.contains('is-hidden')));
  await page2.mouse.click(720, 520);
  await page2.waitForTimeout(80);
  console.log('ripple de click:', await page2.evaluate(() => document.querySelectorAll('.cursor-ripple').length > 0));

  // Un gesto de rueda = una lámina
  await page2.evaluate(() => window.scrollTo(0, 0));
  await page2.waitForTimeout(500);
  await page2.mouse.wheel(0, 120);
  await page2.waitForTimeout(1100);
  console.log('rueda avanza lámina:', await page2.evaluate(() => Math.round(window.scrollY) > 0));

  // Navegación con la barra espaciadora
  await page2.evaluate(() => (document.activeElement instanceof HTMLElement ? document.activeElement.blur() : null));
  const y0 = await page2.evaluate(() => window.scrollY);
  await page2.keyboard.press('Space');
  await page2.waitForTimeout(900);
  const y1 = await page2.evaluate(() => window.scrollY);
  console.log('espacio avanza sección:', y0, '→', y1, y1 > y0);

  // Ecosistema venezolano + correo
  console.log('tiles Venezuela:', await page2.locator('.scope-tile').count());
  console.log('correo de contacto:', await page2.evaluate(() => document.querySelector('footer').innerText.includes('llave.app@atomicmail.io')));

  await context.close();
}

// ---------- móvil: menú + axe ----------
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  await page.getByRole('button', { name: 'Abrir menú' }).click();
  await page.locator('#nav-mobile').waitFor();
  console.log('menú móvil abre:', await page.getByRole('button', { name: 'Cerrar menú' }).getAttribute('aria-expanded'));
  await page.locator('#nav-mobile a').first().click();
  await page.waitForTimeout(500);
  console.log('menú móvil cierra al navegar:', (await page.locator('#nav-mobile').count()) === 0);
  await runAxe(page, 'mobile');
  await context.close();
}

// ---------- reduced motion ----------
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1800);
  const heroOpacity = await page.evaluate(() => getComputedStyle(document.querySelector('h1')).opacity);
  console.log('reduced-motion h1 opacity:', heroOpacity);
  await page.screenshot({ path: '/tmp/opencode/site/reduced-hero.png' });
  await context.close();
}

console.log('\nviolaciones totales:', results.reduce((acc, r) => acc + r.violations.length, 0));
await browser.close();
