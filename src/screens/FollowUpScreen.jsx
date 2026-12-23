import ScreenHeader from '../components/ScreenHeader';
import { FOLLOW_UP } from '../data/diagnosis';

export default function FollowUpScreen({ navigate, goBack, showBack, categoryId }) {
  const flow = FOLLOW_UP[categoryId];
  if (!flow) return null;

  const handleSelect = (option) => {
    navigate('result', {
      result: {
        module: option.module,
        secondary: option.secondary,
        confidence: option.confidence,
        reason: option.reason,
        label: option.label,
      },
    });
  };

  return (
    <div className="screen">
      <ScreenHeader title="Tell us more" onBack={goBack} showBack={showBack} />
      <div className="progress" aria-label="Diagnosis progress, step 2 of 3">
        <span className="progress__bar" style={{ width: '66%' }} />
      </div>
      <div className="content">
        <p className="eyebrow">Step 2 of 3</p>
        <h2>{flow.question}</h2>
        <p className="lead">Select the option that fits best.</p>
        <div className="option-list">
          {flow.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className="option-btn"
              onClick={() => handleSelect(opt)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
