import { Link } from 'react-router-dom';

export default function ProjectDetails({ project, onClose, closeRef }) {
  if (!project) return null;

  return (
    <>
      <button
        ref={closeRef}
        type="button"
        className="project-details__close"
        onClick={onClose}
        aria-label="Close project selection"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path
            d="M5 5L19 19M19 5L5 19"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <aside
        className={`project-details project-details--${project.id}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-details-title"
      >
        <p className="project-details__kicker">
          <span className="project-details__num">{project.number}</span>
          <span className="project-details__slash" aria-hidden="true">
            /
          </span>
          <span className="project-details__cat">{project.category}</span>
        </p>

        <h2 id="project-details-title" className="project-details__title">
          {project.title}
        </h2>

        <p className="project-details__copy">{project.description}</p>

        <Link className="explore-btn" to={project.path}>
          <span>Explore Project</span>
          <span className="explore-btn__arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </aside>
    </>
  );
}
