import { useState } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import { profile } from '../data/profile';

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="page-shell contact-page">
      <div className="studio-bg" aria-hidden="true">
        <div className="studio-bg__glow" />
        <div className="studio-bg__floor" />
      </div>

      <SiteHeader />

      <main className="content-main content-main--contact">
        <section className="page-hero page-hero--contact">
          <div className="page-hero__left">
            <span className="intro__rule" aria-hidden="true" />
            <p className="section-kicker">
              <span className="section-kicker__accent">Contact</span>
              <span className="section-kicker__slash" aria-hidden="true">
                /
              </span>
              <span>{profile.contact.kicker}</span>
            </p>
            <h1 className="page-hero__title">Get in Touch</h1>
            <p className="contact-prompt">{profile.contact.prompt}</p>
            <p className="contact-sub">{profile.headline}</p>
            <div className="contact-cv-wrap">
              <a
                className="copy-btn"
                href={profile.contact.cvUrl}
                download={profile.contact.cvFilename}
              >
                Download CV (PDF) ↓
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

          <div className="contact-cards">
            <div className="contact-card">
              <span className="contact-card__label">Email</span>
              <a
                className="contact-card__value"
                href={`mailto:${profile.contact.email}`}
              >
                {profile.contact.email}
              </a>
              <div className="contact-card__actions">
                <a
                  className="explore-btn"
                  href={`mailto:${profile.contact.email}`}
                >
                  <span>Send Email</span>
                  <span className="explore-btn__arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={handleCopyEmail}
                >
                  {copied ? 'Copied' : 'Copy Address'}
                </button>
              </div>
            </div>

            <div className="contact-card">
              <span className="contact-card__label">Phone</span>
              <a
                className="contact-card__value"
                href={`tel:${profile.contact.phone}`}
              >
                {profile.contact.phone}
              </a>
              <div className="contact-card__actions">
                <a
                  className="ghost-link"
                  href={`tel:${profile.contact.phone}`}
                >
                  <span>Call Directly</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <div className="contact-card">
              <span className="contact-card__label">LinkedIn</span>
              <a
                className="contact-card__value"
                href={profile.contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                {profile.contact.linkedinLabel}
              </a>
              <div className="contact-card__actions">
                <a
                  className="ghost-link"
                  href={profile.contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Open Profile</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="page-actions">
          <Link className="ghost-link" to="/">
            <span aria-hidden="true">←</span>
            <span>Back to Selected Work</span>
          </Link>
          <Link className="ghost-link" to="/about">
            <span>About Me &amp; CV</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
