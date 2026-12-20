'use client';

import { X } from 'lucide-react';
import { Modal } from './Modal';

type LightboxProps = {
  src: string | null;
  alt: string;
  caption?: string;
  onClose: () => void;
};

export function Lightbox({ src, alt, caption, onClose }: LightboxProps) {
  return (
    <Modal open={Boolean(src)} onClose={onClose} label={alt || 'Captura ampliada'} className="lightbox-shell">
      <div className="lightbox-top">
        <span>Captura real · Llave</span>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar captura">
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="lightbox-image">
        {src ? <img src={src} alt={alt} /> : null}
      </div>
      {caption ? <p className="lightbox-caption">{caption}</p> : null}
    </Modal>
  );
}
