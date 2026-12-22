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

  const clearSelection = useCallback(() => {
    setSelectedId(null);
    setHoveredId(null);
    requestAnimationFrame(() => {
      lastFocusRef.current?.focus();
    });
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
        clearSelection();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();

    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedId, clearSelection]);

  return (
    <div className={`home${selected ? ' is-selecting' : ''}`}>
      <div className="studio-bg" aria-hidden="true">
        <div className="studio-bg__glow" />
        <div className="studio-bg__floor" />
      </div>

      {selected && (
        <button
          type="button"
          className="home__dismiss"
          aria-label="Deselect project"
          tabIndex={-1}
          onClick={clearSelection}
        />
      )}

      <SiteHeader onReset={selected ? clearSelection : undefined} />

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
                onClose={clearSelection}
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
