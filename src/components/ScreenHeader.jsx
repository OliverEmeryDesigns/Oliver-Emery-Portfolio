export default function ScreenHeader({ title, onBack, showBack }) {
  if (!showBack) return null;
  return (
    <header className="header">
      <button type="button" className="back-btn" onClick={onBack} aria-label="Go back">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M15 5 8 12l7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {title && <h1>{title}</h1>}
    </header>
  );
}
