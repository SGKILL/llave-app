'use client';

import { Download, X } from 'lucide-react';
import { Modal } from './Modal';

type DocViewerProps = {
  doc: { title: string; file: string; pages: number } | null;
  onClose: () => void;
};

export function DocViewer({ doc, onClose }: DocViewerProps) {
  return (
    <Modal open={Boolean(doc)} onClose={onClose} label={doc ? `Visor: ${doc.title}` : 'Visor de documento'}>
      <div className="modal-head">
        <p className="modal-title">
          {doc?.title}
          <span>{doc ? `${doc.pages} páginas · PDF` : ''}</span>
        </p>
        <div className="modal-actions">
          {doc ? (
            <a className="btn btn-ghost btn-sm" href={doc.file} download>
              <Download size={15} aria-hidden="true" /> Descargar
            </a>
          ) : null}
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar visor">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="modal-body">
        {doc ? <iframe src={doc.file} title={doc.title} /> : null}
      </div>
    </Modal>
  );
}
