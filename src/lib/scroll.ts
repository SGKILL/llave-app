/** Puntos de parada del scroll por láminas: inicio de sección y páginas internas. */

const SLIDE_SELECTOR = 'main > section, main > div.standards, footer';

export function getSlides(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(SLIDE_SELECTOR));
}

/**
 * Construye los stops en orden: cada sección aporta su inicio; las secciones
 * más altas que el viewport aportan páginas de viewport hasta su final.
 */
export function getScrollStops(): number[] {
  const vh = window.innerHeight;
  const stops: number[] = [];

  for (const slide of getSlides()) {
    const top = slide.offsetTop;
    const height = slide.offsetHeight;
    stops.push(top);

    if (height > vh * 1.15) {
      for (let y = top + vh; y < top + height - vh * 0.45; y += vh) {
        stops.push(y);
      }
      stops.push(Math.max(top, top + height - vh));
    }
  }

  const unique = [...new Set(stops)].sort((a, b) => a - b);
  // Colapsa stops casi idénticos (fin de sección alta + inicio de la siguiente).
  return unique.filter((value, index) => index === 0 || value - unique[index - 1] > 120);
}

export function nextStop(stops: number[], current: number, direction: 1 | -1): number | null {
  if (direction === 1) {
    const next = stops.find((stop) => stop > current + 10);
    return next ?? null;
  }
  const previous = [...stops].reverse().find((stop) => stop < current - 10);
  return previous ?? null;
}

/** ¿El evento ocurre dentro de algo con scroll propio o un diálogo abierto? */
export function isOwnScrollable(target: EventTarget | null): boolean {
  if (document.querySelector('.modal-backdrop')) return true;
  if (!(target instanceof Element)) return false;

  let node: Element | null = target;
  while (node && node !== document.body) {
    const style = window.getComputedStyle(node);
    if (/(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 4) {
      return true;
    }
    node = node.parentElement;
  }
  return false;
}
