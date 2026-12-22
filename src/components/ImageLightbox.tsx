import React from 'react';
import { X } from 'lucide-react';

interface ImageLightboxProps {
  image: { url: string; alt: string } | null;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({ image, onClose }) => {
  if (!image) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} style={{ zIndex: 180 }}>
      <div
        style={{
          position: 'relative',
          maxWidth: '92vw',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.75rem',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="btn btn-secondary btn-icon"
          onClick={onClose}
          aria-label="Close image preview"
          style={{ position: 'absolute', top: '-44px', right: 0 }}
        >
          <X size={18} />
        </button>
        <img
          src={image.url}
          alt={image.alt}
          style={{
            maxWidth: '92vw',
            maxHeight: '82vh',
            objectFit: 'contain',
            borderRadius: '12px',
            border: '1px solid var(--border-strong)',
            boxShadow: 'var(--shadow-lg)',
          }}
        />
        {image.alt && (
          <div style={{ color: '#e2e8f0', fontSize: '0.9rem', fontWeight: 500 }}>{image.alt}</div>
        )}
      </div>
    </div>
  );
};
