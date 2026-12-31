import { useCallback, useState } from 'react';
import { galleryItems } from '../data/galleryData.js';
import Lightbox from './Lightbox.jsx';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleClose = useCallback(() => setActiveIndex(null), []);
  const handlePrev = useCallback(
    () => setActiveIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1)),
    []
  );
  const handleNext = useCallback(
    () => setActiveIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1)),
    []
  );

  return (
    <section id="gallery" className="section section--alt" aria-labelledby="gallery-heading">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">Visual Story</span>
          <h2 id="gallery-heading">Inside The Beans Talk</h2>
          <p className="section-subtitle">
            Warm interiors, hand-poured espresso, crispy café plates, and cozy corners designed for
            your favourite breaks. Click any photograph to inspect up close.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="gallery-item"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open ${item.title} in lightbox`}
            >
              <img
                src={item.src}
                alt={item.alt}
                width="800"
                height="600"
                loading="lazy"
              />
              <span className="gallery-item__overlay">
                <span className="gallery-item__cat">{item.category}</span>
                <span className="gallery-item__title">{item.title}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <Lightbox
          items={galleryItems}
          activeIndex={activeIndex}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  );
}
