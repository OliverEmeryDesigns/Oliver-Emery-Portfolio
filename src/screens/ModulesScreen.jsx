import ScreenHeader from '../components/ScreenHeader';
import { MODULE_ORDER, MODULES } from '../data/modules';

export default function ModulesScreen({ navigate, goBack, showBack }) {
  return (
    <div className="screen">
      <ScreenHeader title="Modules" onBack={goBack} showBack={showBack} />
      <div className="product-stage product-stage--cutout">
        <img
          src="/images/exploded-view-cutout.png"
          alt="Exploded view of all four speaker modules"
        />
      </div>
      <div className="content">
        <p className="eyebrow">Top to bottom</p>
        <h2>Four replaceable units</h2>
        <p className="lead">Tap a module to see its role and replacement steps.</p>
        <div className="module-stack">
          {MODULE_ORDER.map((id, index) => {
            const mod = MODULES[id];
            return (
              <button
                key={id}
                type="button"
                className="module-row"
                onClick={() => navigate('moduleDetail', { selectedModuleId: id })}
              >
                <span className="module-row__index">{String(index + 1).padStart(2, '0')}</span>
                <img className="module-row__thumb" src={mod.thumb} alt="" />
                <div className="module-row__text">
                  <strong>{mod.name}</strong>
                  <span>{mod.description}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      <div className="footer-actions">
        <button type="button" className="btn-primary" onClick={() => navigate('categories')}>
          Run diagnosis
        </button>
      </div>
    </div>
  );
}
