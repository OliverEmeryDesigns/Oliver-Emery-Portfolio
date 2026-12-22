import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import { profile } from '../data/profile';

export default function AboutPage() {
  return (
    <div className="page-shell about-page">
      <div className="studio-bg" aria-hidden="true">
        <div className="studio-bg__glow" />
        <div className="studio-bg__floor" />
      </div>

      <SiteHeader />

      <main className="content-main">
        <section className="page-hero">
          <div className="page-hero__left">
            <span className="intro__rule" aria-hidden="true" />
            <p className="section-kicker">
              <span className="section-kicker__accent">About</span>
              <span className="section-kicker__slash" aria-hidden="true">
                /
              </span>
              <span>{profile.location}</span>
            </p>
            <h1 className="page-hero__title">{profile.name}</h1>
            <ul className="pillar-list" aria-label="Design approach">
              {profile.pillars.map((pillar) => (
                <li key={pillar} className="pillar-list__item">
                  {pillar}
                </li>
              ))}
            </ul>
          </div>

          <div className="page-hero__right">
            <p className="about-lead">{profile.headline}</p>
            <p className="about-bio">{profile.bio}</p>
            <div className="about-hero-actions">
              <a
                className="explore-btn"
                href={profile.contact.cvUrl}
                download={profile.contact.cvFilename}
              >
                <span>Download CV (PDF)</span>
                <span className="explore-btn__arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
              <a
                className="copy-btn"
                href={profile.contact.portfolioUrl}
                download={profile.contact.portfolioFilename}
              >
                Download Portfolio (PDF) ↓
              </a>
            </div>
          </div>
        </section>

        <section className="about-grid" aria-label="Skills">
          <div className="about-panel">
            <h2 className="about-panel__title">
              <span>Technical Skills</span>
              <span className="about-panel__slash" aria-hidden="true">
                /
              </span>
            </h2>
            <ul className="skill-list">
              {profile.technicalSkills.map((skill) => (
                <li key={skill} className="skill-list__item">
                  <span className="skill-list__dot" aria-hidden="true" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-panel">
            <h2 className="about-panel__title">
              <span>Professional Skills</span>
              <span className="about-panel__slash" aria-hidden="true">
                /
              </span>
            </h2>
            <ul className="skill-list">
              {profile.professionalSkills.map((skill) => (
                <li key={skill} className="skill-list__item">
                  <span className="skill-list__dot" aria-hidden="true" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="about-grid" aria-label="Education and experience">
          <div className="about-panel">
            <h2 className="about-panel__title">
              <span>Education &amp; Qualifications</span>
              <span className="about-panel__slash" aria-hidden="true">
                /
              </span>
            </h2>
            <ol className="timeline">
              {profile.education.map((item) => (
                <li key={item.level} className="timeline__item">
                  <span
                    className={`timeline__node${item.current ? ' is-current' : ''}`}
                    aria-hidden="true"
                  />
                  <div className="timeline__body">
                    <p className="timeline__primary">{item.level}</p>
                    <p className="timeline__secondary">{item.period}</p>
                    {item.details.map((line) => (
                      <p key={line} className="timeline__detail">
                        {line}
                      </p>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="about-panel">
            <h2 className="about-panel__title">
              <span>Experience</span>
              <span className="about-panel__slash" aria-hidden="true">
                /
              </span>
            </h2>
            <ol className="timeline">
              {profile.experience.map((item) => (
                <li key={`${item.role}-${item.organisation}`} className="timeline__item">
                  <span
                    className={`timeline__node${item.current ? ' is-current' : ''}`}
                    aria-hidden="true"
                  />
                  <div className="timeline__body">
                    <p className="timeline__primary">
                      {item.role} — <span className="timeline__org">{item.organisation}</span>
                    </p>
                    <p className="timeline__secondary">{item.period}</p>
                    {item.summary && <p className="timeline__detail">{item.summary}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="page-actions">
          <Link className="explore-btn" to="/">
            <span>Explore Selected Work</span>
            <span className="explore-btn__arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link className="ghost-link" to="/contact">
            <span>Contact Details</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
