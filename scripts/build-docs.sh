#!/usr/bin/env bash
# Genera los PDFs públicos de Llave con WeasyPrint y escribe public/docs/manifest.json.
set -euo pipefail
cd "$(dirname "$0")/.."

OUT=public/docs
mkdir -p "$OUT"

command -v weasyprint >/dev/null || { echo "Falta weasyprint (pip install weasyprint)" >&2; exit 1; }

build() {
  local src="$1" pdf="$2"
  echo "→ $src → $pdf"
  weasyprint "$src" "$pdf"
  local magic size
  magic=$(head -c 4 "$pdf")
  [ "$magic" = "%PDF" ] || { echo "Salida no es PDF: $pdf" >&2; exit 1; }
  size=$(stat -c%s "$pdf")
  [ "$size" -gt 0 ] || { echo "PDF vacío: $pdf" >&2; exit 1; }
  local pages=""
  if command -v pdfinfo >/dev/null; then
    pages=$(pdfinfo "$pdf" | awk '/^Pages:/ {print $2}')
  fi
  echo "  ok · ${size} bytes · ${pages:-?} páginas"
  echo "$pages"
}

p_producto=$(build docs-src/producto.html "$OUT/llave-producto.pdf" | tail -1)
p_seguridad=$(build docs-src/seguridad.html "$OUT/llave-seguridad.pdf" | tail -1)
p_despliegue=$(build docs-src/despliegue.html "$OUT/llave-despliegue.pdf" | tail -1)
p_propuesta=$(build docs-src/propuesta.html "$OUT/llave-propuesta.pdf" | tail -1)

size_of() { stat -c%s "$OUT/$1"; }

cat > "$OUT/manifest.json" <<JSON
{
  "generatedAt": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
  "documents": [
    {
      "id": "producto",
      "title": "Dossier de producto",
      "file": "/docs/llave-producto.pdf",
      "summary": "Qué es Llave, capacidades reales del autenticador, experiencia de uso y casos de empresa.",
      "pages": ${p_producto:-0},
      "bytes": $(size_of llave-producto.pdf)
    },
    {
      "id": "seguridad",
      "title": "Postura de seguridad",
      "file": "/docs/llave-seguridad.pdf",
      "summary": "Modelo de confianza local-first, qué protege la app, el servicio en Rust y qué no promete.",
      "pages": ${p_seguridad:-0},
      "bytes": $(size_of llave-seguridad.pdf)
    },
    {
      "id": "despliegue",
      "title": "Guía de despliegue",
      "file": "/docs/llave-despliegue.pdf",
      "summary": "Requisitos, variables públicas, arranque, conexión de la app, bóveda de respaldos y operación.",
      "pages": ${p_despliegue:-0},
      "bytes": $(size_of llave-despliegue.pdf)
    },
    {
      "id": "propuesta",
      "title": "Propuesta de implantación",
      "file": "/docs/llave-propuesta.pdf",
      "summary": "Para quién es, alcance, fases, entregables y lo que necesita el cliente. Sin precios inventados.",
      "pages": ${p_propuesta:-0},
      "bytes": $(size_of llave-propuesta.pdf)
    }
  ]
}
JSON

echo "manifest → $OUT/manifest.json"
# El sitio importa el manifiesto en tiempo de build.
cp "$OUT/manifest.json" src/content/docs.generated.json
echo "manifest → src/content/docs.generated.json"
