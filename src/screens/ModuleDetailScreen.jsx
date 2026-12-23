import ExplodedView from '../components/ExplodedView';
import ScreenHeader from '../components/ScreenHeader';
import { MODULES } from '../data/modules';

export default function ModuleDetailScreen({
  selectedModuleId,
  goBack,
  showBack,
  navigate,
  reset,
}) {
  const mod = MODULES[selectedModuleId];
  if (!mod) return null;

  return (
    <div className="screen">
      <ScreenHeader title={mod.shortName} onBack={goBack} showBack={showBack} />
      <div className="content">
        <p className="eyebrow">Replaceable module</p>
        <h2>{mod.name}</h2>
        <p className="lead">{mod.description}</p>

        <ExplodedView moduleId={mod.id} />

        {mod.thumb && (
          <div className="module-photo">
            <img src={mod.thumb} alt={mod.name} />
          </div>
        )}

        <p className="steps-title">How to replace</p>
        <ol className="steps-list">
          {mod.replacementSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
      <div className="footer-actions">
        <button type="button" className="btn-primary" onClick={() => navigate('shop')}>
          Get this part
        </button>
        <button type="button" className="btn-secondary" onClick={() => navigate('categories')}>
          Something wrong? Diagnose
        </button>
        <button type="button" className="btn-ghost" onClick={reset}>
          Back to home
        </button>
      </div>
    </div>
  );
}
