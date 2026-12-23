import { MODULES } from '../data/modules';

export default function ExplodedView({ moduleId, alt = 'Exploded view of modular speaker' }) {
  const mod = MODULES[moduleId];
  if (!mod) return null;

  const { top, height } = mod.highlight;

  return (
    <figure className="exploded-wrap">
      <div className="exploded-media">
        <img src="/images/exploded-view-cutout.png" alt={alt} />
        <div
          className="exploded-highlight"
          style={{ top, height }}
          aria-hidden
        />
      </div>
      <figcaption className="exploded-caption">
        Highlighted module · {mod.shortName}
      </figcaption>
    </figure>
  );
}
