const ICONS = {
  power: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M13 2 4.8 13.2h6.1L11 22l8.2-11.2h-6.1L13 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  sound: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  voice: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="9" y="3.5" width="6" height="10" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6.5 11.5a5.5 5.5 0 0 0 11 0M12 17v3.5M9 20.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  controls: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="8.2" r="1" fill="currentColor" />
      <circle cx="8.4" cy="13.4" r="1" fill="currentColor" />
      <circle cx="15.6" cy="13.4" r="1" fill="currentColor" />
    </svg>
  ),
  physical: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="7" y="3.5" width="10" height="17" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 9.5h10M7 14.5h10" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  modules: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 7.5 12 4l7 3.5-7 3.5L5 7.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M5 12 12 15.5 19 12M5 16.5 12 20l7-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  parts: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 8.5h15v11h-15v-11Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 8.5V7a4 4 0 0 1 8 0v1.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  help: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9.6 9.4a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1.1.9-1.1 1.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="16.6" r="0.8" fill="currentColor" />
    </svg>
  ),
};

export default function DiagnosticIcon({ name }) {
  return <span className="diag-icon">{ICONS[name] ?? ICONS.help}</span>;
}
