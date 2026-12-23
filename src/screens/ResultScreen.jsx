import ExplodedView from '../components/ExplodedView';
import ScreenHeader from '../components/ScreenHeader';
import { MODULES } from '../data/modules';

const CONFIDENCE_LABELS = {
  high: 'Likely match',
  medium: 'Probable match',
  low: 'Possible match',
};

export default function ResultScreen({ result, reset, goBack, showBack, navigate }) {
  if (!result) return null;

  const mod = MODULES[result.module];
  const secondary = result.secondary ? MODULES[result.secondary] : null;

  return (
    <div className="screen">
      <ScreenHeader title="Diagnosis" onBack={goBack} showBack={showBack} />
      <div className="progress" aria-label="Diagnosis progress, step 3 of 3">
        <span className="progress__bar" style={{ width: '100%' }} />
      </div>
      <div className="content">
        <p className="eyebrow">Step 3 of 3</p>
        <span className={`result-badge result-badge--${result.confidence}`}>
          {CONFIDENCE_LABELS[result.confidence]}
        </span>
        <p className="result-kicker">Replace this module</p>
        <h2 className="module-name">{mod.name}</h2>

        <ExplodedView moduleId={result.module} />

        <div className="reason-box">
          <strong>Why this module?</strong>
          <p>{result.reason}</p>
        </div>

        {secondary && (
          <p className="secondary-note">
            If replacing <strong>{mod.shortName}</strong> doesn’t fix the issue, also
            check the <strong>{secondary.name}</strong>.
          </p>
        )}

        <p className="steps-title">Replacement steps</p>
        <ol className="steps-list">
          {mod.replacementSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
      <div className="footer-actions">
        <button
          type="button"
          className="btn-primary"
          onClick={() => navigate('shop')}
        >
          Get replacement part
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => navigate('moduleDetail', { selectedModuleId: result.module })}
        >
          View module details
        </button>
        <button type="button" className="btn-ghost" onClick={reset}>
          Start over
        </button>
      </div>
    </div>
  );
}
