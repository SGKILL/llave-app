'use client';

import { useState } from 'react';
import { Download, FileText, Maximize2 } from 'lucide-react';
import docs from '@/content/docs.generated.json';
import { formatBytes } from '@/lib/format';
import { asset } from '@/lib/assets';
import { DocViewer } from './ui/DocViewer';
import { Reveal } from './ui/Reveal';

type Doc = {
  id: string;
  title: string;
  file: string;
  summary: string;
  pages: number;
  bytes: number;
};

const documents = docs.documents as Doc[];

export function DocumentsSection() {
  const [openDoc, setOpenDoc] = useState<Doc | null>(null);

  return (
    <section className="section section-alt" id="documentos" aria-labelledby="documentos-title">
      <div className="container">
        <div className="section-head">
          <Reveal className="lead-block">
            <p className="eyebrow">Documentos</p>
            <h2 className="section-title" id="documentos-title">
              El dossier técnico, en PDF real.
            </h2>
            <p className="section-sub">
              Cuatro documentos generados con WeasyPrint desde HTML/CSS paged-media. Todo lo que un
              equipo de TI necesita para evaluar sin pedir una llamada.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="chip">
              <span className="dot" aria-hidden="true" />
              Documento público
            </span>
          </Reveal>
        </div>

        <div className="docs-grid">
          {documents.map((doc, index) => (
            <Reveal key={doc.id} delay={(index % 2) * 0.08}>
              <article className="doc-card">
                <div className="doc-head">
                  <span className="doc-kind">PDF · {doc.id}</span>
                  <span className="doc-meta">
                    {doc.pages} páginas · {formatBytes(doc.bytes)}
                  </span>
                </div>
                <h3>{doc.title}</h3>
                <p>{doc.summary}</p>
                <div className="doc-actions">
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpenDoc(doc)}>
                    <Maximize2 size={14} aria-hidden="true" />
                    Abrir
                  </button>
                  <a className="btn btn-ghost btn-sm" href={asset(doc.file)} download>
                    <Download size={14} aria-hidden="true" />
                    Descargar
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 26, color: 'var(--faint)', fontSize: 12.5 }}>
          <FileText size={14} aria-hidden="true" />
          Los documentos son públicos: no contienen credenciales, datos personales ni hallazgos de seguridad.
        </p>
      </div>

      <DocViewer
        doc={openDoc ? { title: openDoc.title, file: asset(openDoc.file), pages: openDoc.pages } : null}
        onClose={() => setOpenDoc(null)}
      />
    </section>
  );
}
