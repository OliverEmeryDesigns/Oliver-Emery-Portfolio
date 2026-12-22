import { useCallback, useEffect, useRef, useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import ProductCard from '../components/ProductCard';
import ProjectDetails from '../components/ProjectDetails';
import { projects } from '../data/projects';

export default function HomePage() {
  const [selectedId, setSelectedId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const closeRef = useRef(null);
  const lastFocusRef = useRef(null);

  const selected = projects.find((project) => project.id === selectedId) ?? null;
  const highlightId = selectedId ?? hoveredId;

  const clearSelection = useCallback((restoreFocus = false) => {
    setSelectedId(null);
    setHoveredId(null);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        lastFocusRef.current?.focus();
      });
    }
  }, []);

  const selectProject = useCallback((id) => {
    lastFocusRef.current = document.activeElement;
    setSelectedId(id);
    setHoveredId(null);
  }, []);

  useEffect(() => {
    if (!selectedId) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        clearSelection(true);
      }
    };

    const onPointerDown = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (
        target.closest('.product-card.is-selected') ||
        target.closest('.project-details') ||
        target.closest('.project-details__close')
      ) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      const swallowClick = (clickEvent) => {
        clickEvent.preventDefault();
        clickEvent.stopPropagation();
      };
      document.addEventListener('click', swallowClick, { capture: true, once: true });
      setTimeout(() => document.removeEventListener('click', swallowClick, true), 400);
      clearSelection(false);
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown, true);
    closeRef.current?.focus({ preventScroll: true });

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, [selectedId, clearSelection]);

  return (
    <div className={`home${selected ? ' is-selecting' : ''}`}>
      <div className="studio-bg" aria-hidden="true">
        <div className="studio-bg__glow" />
        <div className="studio-bg__floor" />
      </div>

      <SiteHeader onReset={selected ? () => clearSelection(false) : undefined} />

      <main className="home-main">
        <section className="intro" aria-label="Introduction">
          <span className="intro__rule" aria-hidden="true" />
          <h1 className="intro__title">
            Product
            <br />
            Designer
          </h1>
          <p className="intro__sub">
            Industrial Design
            <br />
            Portfolio
          </p>
        </section>

        <section className="stage" aria-label="Selected work">
          <div className="stage__products">
            {projects.map((project) => (
              <ProductCard
                key={project.id}
                project={project}
                isHovered={!selectedId && hoveredId === project.id}
                isSelected={selectedId === project.id}
                isDimmed={Boolean(highlightId) && highlightId !== project.id}
                isSelecting={Boolean(selectedId)}
                onHover={(id) => {
                  if (!selectedId) setHoveredId(id);
                }}
                onLeave={() => {
                  if (!selectedId) setHoveredId(null);
                }}
                onSelect={selectProject}
              />
            ))}

            {selected && (
              <ProjectDetails
                project={selected}
                onClose={() => clearSelection(false)}
                closeRef={closeRef}
              />
            )}
          </div>
        </section>

        <ol className="stage-dots" aria-label="Projects">
          {projects.map((project) => (
            <li key={project.id}>
              <button
                type="button"
                className={`stage-dots__btn${(highlightId ?? '01') === project.id ? ' is-active' : ''}`}
                aria-label={`Select ${project.number} ${project.category}: ${project.title}`}
                aria-pressed={selectedId === project.id}
                onClick={() => selectProject(project.id)}
              />
            </li>
          ))}
        </ol>
      </main>

      <footer className="home-footer">
        <p className="explore-hint">
          <span className="explore-hint__line" aria-hidden="true" />
          <span>Explore selected work</span>
          <span className="explore-hint__arrow" aria-hidden="true">
            →
          </span>
        </p>
      </footer>
    </div>
  );
}
