/** Utilidades de formato compartidas por la UI. */

export function formatBytes(bytes: number): string {
  if (!bytes) return '—';
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatPages(pages: number): string {
  if (!pages) return 'PDF';
  return `${pages} ${pages === 1 ? 'página' : 'páginas'}`;
}
