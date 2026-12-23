import { useCallback, useEffect, useRef, useState } from 'react';
import DiagnosticSlide from './DiagnosticSlide';

/**
 * Reusable responsive slide-through gallery for extracted PDF portfolio pages.
 * Preserves original A3 landscape page composition with zero cropping.
 */
export default function SlideGallery({ slides, projectTitle }) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const touchStartX = useRef(null);
  const total = slides.length;

  useEffect(() => {
    setIndex(0);
    setExpanded(false);
  }, [slides]);

  const goPrev = useCallback(() => {
    setIndex((current) => (current === 0 ? total - 1 : current - 1));
  }, [total]);

  const goNext = useCallback(() => {
    setIndex((current) => (current === total - 1 ? 0 : current + 1));
  }, [total]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'Escape' && expanded) {
        event.preventDefault();
        setExpanded(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goPrev, goNext, expanded]);

  useEffect(() => {
    if (!expanded) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [expanded]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 44) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const currentSlide = slides[index] ?? slides[0];
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section
      className="gallery"
      aria-roledescription="carousel"
      aria-label={`${projectTitle} portfolio pages`}
    >
      <div className="gallery__toolbar">
        <div className="gallery__meta">
          <span className="gallery__counter" aria-live="polite">
            <span className="gallery__counter-current">{pad(index + 1)}</span>
            <span className="gallery__counter-sep" aria-hidden="true">
              /
            </span>
            <span>{pad(total)}</span>
          </span>
          <span className="gallery__caption">{currentSlide.label}</span>
        </div>

        <button
          type="button"
          className="gallery__expand"
          onClick={() => setExpanded(true)}
          aria-label={`View ${currentSlide.label} fullscreen`}
        >
          <span>Full Screen</span>
          <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
            <path
              d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div
        className={`gallery__viewport${currentSlide.type === 'diagnostic-app' ? ' is-interactive' : ''}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="gallery__track"
          style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
        >
          {slides.map((slide, slideIdx) => {
            const isNear = Math.abs(slideIdx - index) <= 1;
            const slideKey = slide.src ?? `${slide.type}-${slideIdx}`;
            return (
              <figure
                key={slideKey}
                className="gallery__slide"
                aria-hidden={slideIdx !== index}
              >
                {slide.type === 'diagnostic-app' ? (
                  <DiagnosticSlide />
                ) : (
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    width="2000"
                    height="1415"
                    loading={isNear ? 'eager' : 'lazy'}
                    decoding="async"
                    className="gallery__img"
                    onClick={() => setExpanded(true)}
                  />
                )}
              </figure>
            );
          })}
        </div>

        <button
          type="button"
          className="gallery__arrow gallery__arrow--prev"
          onClick={goPrev}
          aria-label="Previous slide"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M15 5l-7 7 7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          className="gallery__arrow gallery__arrow--next"
          onClick={goNext}
          aria-label="Next slide"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M9 5l7 7-7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="gallery__controls">
        <div className="gallery__dots" role="tablist" aria-label="Select portfolio page">
          {slides.map((slide, slideIdx) => (
            <button
              key={slide.src ?? `${slide.type}-${slideIdx}`}
              type="button"
              role="tab"
              aria-selected={slideIdx === index}
              aria-label={`Slide ${slideIdx + 1}: ${slide.label}`}
              className={`gallery__dot${slideIdx === index ? ' is-active' : ''}`}
              onClick={() => setIndex(slideIdx)}
            />
          ))}
        </div>

        <p className="gallery__hint">Use ← → keys or swipe to browse pages</p>
      </div>

      <div className="gallery__thumbs" aria-label="Page thumbnails">
        {slides.map((slide, slideIdx) => (
          <button
            key={slide.src ?? `${slide.type}-${slideIdx}`}
            type="button"
            className={`gallery__thumb${slideIdx === index ? ' is-active' : ''}`}
            aria-label={`Jump to page ${slideIdx + 1}: ${slide.label}`}
            aria-current={slideIdx === index ? 'true' : undefined}
            onClick={() => setIndex(slideIdx)}
          >
            {slide.type === 'diagnostic-app' ? (
              <div className="gallery__thumb-live" aria-hidden="true">
                <span className="gallery__thumb-badge">LIVE APP</span>
                <span className="gallery__thumb-phone" />
              </div>
            ) : (
              <img
                src={slide.src}
                alt=""
                width="240"
                height="170"
                loading="lazy"
                decoding="async"
              />
            )}
            <span className="gallery__thumb-label">
              <span>{pad(slideIdx + 1)}</span>
              <span>{slide.label}</span>
            </span>
          </button>
        ))}
      </div>

      {expanded && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} — ${currentSlide.label}`}
          onClick={() => setExpanded(false)}
        >
          <div className="lightbox__inner" onClick={(event) => event.stopPropagation()}>
            <div className="lightbox__bar">
              <span className="gallery__counter">
                <span className="gallery__counter-current">{pad(index + 1)}</span>
                <span className="gallery__counter-sep" aria-hidden="true">
                  /
                </span>
                <span>{pad(total)}</span>
                <span className="lightbox__title">{currentSlide.label}</span>
              </span>
              <button
                type="button"
                className="lightbox__close"
                onClick={() => setExpanded(false)}
                aria-label="Close fullscreen view"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path
                    d="M5 5L19 19M19 5L5 19"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="lightbox__stage">
              <button
                type="button"
                className="gallery__arrow gallery__arrow--prev"
                onClick={goPrev}
                aria-label="Previous slide"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path
                    d="M15 5l-7 7 7 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {currentSlide.type === 'diagnostic-app' ? (
                <div className="lightbox__interactive">
                  <DiagnosticSlide />
                </div>
              ) : (
                <img
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  className="lightbox__img"
                />
              )}

              <button
                type="button"
                className="gallery__arrow gallery__arrow--next"
                onClick={goNext}
                aria-label="Next slide"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path
                    d="M9 5l7 7-7 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
