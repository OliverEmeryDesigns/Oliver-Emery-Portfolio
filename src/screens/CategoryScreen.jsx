import ScreenHeader from '../components/ScreenHeader';
import DiagnosticIcon from '../components/DiagnosticIcons';
import { SYMPTOM_CATEGORIES } from '../data/diagnosis';

export default function CategoryScreen({ navigate, goBack, showBack }) {
  return (
    <div className="screen">
      <ScreenHeader title="Diagnose" onBack={goBack} showBack={showBack} />
      <div className="product-stage product-stage--compact product-stage--cutout">
        <img
          src="/images/exploded-view-cutout.png"
          alt="Exploded view showing four modular units"
        />
      </div>
      <div className="content">
        <p className="eyebrow">Step 1 of 3</p>
        <h2>What seems to be the problem?</h2>
        <p className="lead">Choose the category that best matches the issue.</p>
        <div className="category-grid">
          {SYMPTOM_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="category-card"
              onClick={() => navigate('followUp', { categoryId: cat.id })}
            >
              <span className="category-card__icon">
                <DiagnosticIcon name={cat.icon} />
              </span>
              <div className="category-card__text">
                <strong>{cat.label}</strong>
                <span>{cat.description}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
