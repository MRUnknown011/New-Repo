import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({ items, activeIndex, onClose, onPrev, onNext }) {
  const closeBtnRef = useRef(null);
  const current = items[activeIndex];

  useEffect(() => {
    closeBtnRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose, onPrev, onNext]);

  if (!current) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery preview: ${current.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox__dialog">
        <button
          ref={closeBtnRef}
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close image preview"
        >
          <X size={20} />
        </button>

        {items.length > 1 && (
          <>
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={onPrev}
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={onNext}
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        <div className="lightbox__media">
          <img src={current.src} alt={current.alt} />
        </div>

        <div className="lightbox__caption">
          <div>
            <div className="lightbox__title">{current.title}</div>
            <p style={{ fontSize: '0.86rem' }}>{current.category}</p>
          </div>
          <span className="lightbox__counter">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
