import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import './ProjectGallery.css';

export default function ProjectGallery({ images = [], projectTitle }) {
  const [activeImage, setActiveImage] = useState(null);

  if (!images.length) return null;

  return (
    <div className="project-gallery">
      <div className={`gallery-grid ${images.length === 1 ? 'is-single' : ''}`}>
        {images.map((item, idx) => (
          <figure key={item.src + idx} className="gallery-item">
            <button
              type="button"
              className="gallery-thumb-btn"
              onClick={() => setActiveImage(item)}
              aria-label={`Inspect ${item.caption || `${projectTitle} visual ${idx + 1}`}`}
            >
              <img
                src={item.src}
                alt={item.alt || `${projectTitle} visual ${idx + 1}`}
              />
              <span className="gallery-zoom-hint" aria-hidden="true">
                <ZoomIn size={15} />
              </span>
            </button>
            {item.caption && (
              <figcaption className="gallery-caption">
                <span className="gallery-badge font-mono">
                  {item.isRealScreenshot ? 'Repository Screenshot' : 'Conceptual Visual'}
                </span>
                <span>{item.caption}</span>
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {activeImage && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.caption || projectTitle}
          onClick={() => setActiveImage(null)}
        >
          <div className="gallery-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gallery-lightbox-close"
              onClick={() => setActiveImage(null)}
              aria-label="Close enlarged visual"
            >
              <X size={20} />
            </button>
            <img src={activeImage.src} alt={activeImage.alt || projectTitle} />
            {activeImage.caption && (
              <p className="gallery-lightbox-caption">{activeImage.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
