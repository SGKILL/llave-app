/**
 * Prefijo de ruta para despliegues bajo subruta (GitHub Pages, etc.).
 * En raíz queda vacío: los assets se sirven desde /.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}
