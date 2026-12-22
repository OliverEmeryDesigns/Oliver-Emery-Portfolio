import { useEffect, useRef, useState } from 'react';
import { PlaceholderByType } from './ProductPlaceholders';

/**
 * Dedicated media slot for a KeyShot turntable / hero video.
 * Drop .mp4 files into public/media/ matching src/data/projects.js.
 */
export default function ProductMedia({ project, priority = false }) {
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoReady) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [videoReady]);

  return (
    <div className="product-media" data-media-slot={project.id}>
      <video
        ref={videoRef}
        className={`product-media__video${videoReady ? ' is-ready' : ''}`}
        muted
        loop
        playsInline
        preload={priority ? 'auto' : 'metadata'}
        poster={project.posterSrc}
        onLoadedData={() => setVideoReady(true)}
        onError={() => setVideoReady(false)}
        aria-label={`${project.title} KeyShot product video`}
      >
        <source src={project.videoSrc} type="video/mp4" />
      </video>

      {!videoReady && (
        <div className="product-media__placeholder">
          <PlaceholderByType type={project.placeholder} />
        </div>
      )}
    </div>
  );
}
