import { Link, Navigate, useParams } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import SlideGallery from '../components/SlideGallery';
import { getProjectBySlug, projects } from '../data/projects';

export default function ProjectPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="page-shell project-page">
      <div className="studio-bg" aria-hidden="true">
        <div className="studio-bg__glow" />
        <div className="studio-bg__floor" />
      </div>

      <SiteHeader />

      <main className="project-main">
        <div className="project-top">
          <Link className="back-link" to="/">
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </Link>

          <p className="project-kicker">
            <span className="project-kicker__num">{project.number}</span>
            <span className="project-kicker__slash" aria-hidden="true">
              /
            </span>
            <span>{project.category}</span>
          </p>
        </div>

        <header className="project-hero">
          <div className="project-hero__heading">
            <h1 className="project-hero__title">{project.title}</h1>
            <p className="project-hero__subtitle">{project.subtitle}</p>
          </div>
        </header>

        {project.summary && (
          <dl className="project-summary" aria-label="Project summary">
            {project.summary.map((item) => (
              <div key={item.label} className="project-summary__item">
                <dt className="project-summary__label">{item.label}</dt>
                <dd className="project-summary__value">{item.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <SlideGallery slides={project.slides} projectTitle={project.title} />

        <nav className="project-pager" aria-label="Other projects">
          <Link className="project-pager__link" to={prevProject.path}>
            <span className="project-pager__eyebrow">← Previous Project</span>
            <span className="project-pager__name">
              {prevProject.number} / {prevProject.title}
            </span>
          </Link>

          <Link className="project-pager__link project-pager__link--next" to={nextProject.path}>
            <span className="project-pager__eyebrow">Next Project →</span>
            <span className="project-pager__name">
              {nextProject.number} / {nextProject.title}
            </span>
          </Link>
        </nav>
      </main>
    </div>
  );
}
