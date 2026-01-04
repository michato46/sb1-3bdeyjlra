import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect } from 'react';

interface ImageModalProps {
  imageUrl: string;
  onClose: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  hasMultiple?: boolean;
}

function ImageModal({ imageUrl, onClose, onPrevious, onNext, hasMultiple }: ImageModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (hasMultiple) {
        if (e.key === 'ArrowLeft' && onPrevious) {
          onPrevious();
        } else if (e.key === 'ArrowRight' && onNext) {
          onNext();
        }
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, onPrevious, onNext, hasMultiple]);

  return (
    <div className="image-modal-overlay" onClick={onClose}>
      <button className="image-modal-close" onClick={onClose} aria-label="Zavřít">
        <X size={32} />
      </button>

      {hasMultiple && onPrevious && (
        <button
          className="image-modal-nav image-modal-prev"
          onClick={(e) => {
            e.stopPropagation();
            onPrevious();
          }}
          aria-label="Předchozí obrázek"
        >
          <ChevronLeft size={40} />
        </button>
      )}

      {hasMultiple && onNext && (
        <button
          className="image-modal-nav image-modal-next"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label="Další obrázek"
        >
          <ChevronRight size={40} />
        </button>
      )}

      <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
        <img src={imageUrl} alt="Zvětšený obrázek" />
      </div>
    </div>
  );
}

export default ImageModal;
