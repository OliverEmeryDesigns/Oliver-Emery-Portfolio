import { useState } from 'react';
import DiagnosticIcon from '../components/DiagnosticIcons';

const HELP_PHONE = '07714623561';
const HELP_EMAIL = 'support@alexastack-help.com';

export default function HomeScreen({ navigate }) {
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <div className="screen screen--home">
      <div className="home-hero">
        <img
          className="home-hero__image"
          src="/images/hero-home.jpg"
          alt="Modular smart speaker on a side table, close-up"
        />
        <div className="home-hero__shade" />
        <div className="home-hero__copy">
          <p className="eyebrow">Amazon Stack</p>
          <h2>Find the faulty module</h2>
          <p className="lead">
            Answer a few questions about sound, power, or controls. We’ll identify
            the part to replace and walk you through the swap.
          </p>
        </div>
      </div>

      <div className="home-actions">
        <button type="button" className="btn-primary" onClick={() => navigate('categories')}>
          Diagnose speaker
        </button>
        <div className="home-shortcuts">
          <button type="button" className="shortcut" onClick={() => navigate('modules')}>
            <DiagnosticIcon name="modules" />
            <span>Modules</span>
          </button>
          <button type="button" className="shortcut" onClick={() => navigate('shop')}>
            <DiagnosticIcon name="parts" />
            <span>Parts</span>
          </button>
          <button type="button" className="shortcut" onClick={() => setHelpOpen(true)}>
            <DiagnosticIcon name="help" />
            <span>Help</span>
          </button>
        </div>
      </div>

      {helpOpen && (
        <div
          className="help-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="help-title"
          onClick={() => setHelpOpen(false)}
        >
          <div className="help-panel" onClick={(e) => e.stopPropagation()}>
            <h2 id="help-title" className="help-panel__title">
              Need help?
            </h2>
            <p className="help-panel__lead">Contact support, or share this app to a phone.</p>
            <ul className="help-panel__contacts">
              <li>
                <span className="help-panel__label">Phone</span>
                <a href={`tel:${HELP_PHONE}`} className="help-panel__link">
                  {HELP_PHONE}
                </a>
              </li>
              <li>
                <span className="help-panel__label">Email</span>
                <a href={`mailto:${HELP_EMAIL}`} className="help-panel__link">
                  {HELP_EMAIL}
                </a>
              </li>
            </ul>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setHelpOpen(false);
                navigate('share');
              }}
            >
              Share app with QR code
            </button>
            <button type="button" className="btn-primary" onClick={() => setHelpOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
