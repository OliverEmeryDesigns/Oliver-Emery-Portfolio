import { useEffect, useRef, useState } from 'react';
import DiagnosticApp from '../DiagnosticApp';

const PHONE_W = 390;
const PHONE_H = 844;

/**
 * Slide 06 for Amazon Stack: interactive iPhone prototype matching the
 * light warm-grey + #FFD400 visual language of Amazon Stack PDF slides 1–5.
 * Renders DiagnosticApp at an exact 390×844 iPhone viewport and scales it
 * proportionally to fit the bezel with zero layout distortion.
 */
export default function DiagnosticSlide() {
  const [resetCount, setResetCount] = useState(0);
  const [scale, setScale] = useState(0.7);
  const screenRef = useRef(null);

  useEffect(() => {
    const el = screenRef.current;
    if (!el) return undefined;

    const updateScale = () => {
      const { clientWidth, clientHeight } = el;
      if (!clientWidth || !clientHeight) return;
      const next = Math.min(clientWidth / PHONE_W, clientHeight / PHONE_H);
      setScale(next);
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stopGallerySwipe = (event) => {
    event.stopPropagation();
  };

  return (
    <div className="diag-slide">
      <div className="diag-slide__info">
        <span className="diag-slide__rule" aria-hidden="true" />
        <h2 className="diag-slide__title">
          Interactive
          <br />
          Diagnostic App
        </h2>

        <p className="diag-slide__badge">
          <span className="diag-slide__pulse" aria-hidden="true" />
          <span>Live Prototype · Click Phone to Try</span>
        </p>

        <p className="diag-slide__lead">
          Test the companion app directly inside the iPhone. Click through symptoms,
          isolate the faulty speaker module, and follow guided replacement steps.
        </p>

        <ol className="diag-slide__steps">
          <li>
            <span className="diag-slide__step-num">01</span>
            <span>Choose a fault symptom or inspect modules</span>
          </li>
          <li>
            <span className="diag-slide__step-num">02</span>
            <span>Follow guided diagnostics to isolate the part</span>
          </li>
          <li>
            <span className="diag-slide__step-num">03</span>
            <span>View replacement instructions &amp; genuine spares</span>
          </li>
        </ol>

        <div className="diag-slide__actions">
          <button
            type="button"
            className="diag-slide__reset"
            onClick={() => setResetCount((c) => c + 1)}
          >
            ↺ Reset App
          </button>
          <span className="diag-slide__pointer">Interactive screen →</span>
        </div>
      </div>

      <div
        className="diag-slide__phone-stage"
        onTouchStart={stopGallerySwipe}
        onTouchEnd={stopGallerySwipe}
      >
        <div className="iphone-frame" role="region" aria-label="Interactive Amazon Stack iPhone app">
          <div className="iphone-frame__island" aria-hidden="true" />
          <div className="iphone-frame__screen" ref={screenRef}>
            <div
              className="iphone-frame__canvas"
              style={{
                width: `${PHONE_W}px`,
                height: `${PHONE_H}px`,
                transform: `scale(${scale})`,
              }}
            >
              <DiagnosticApp embedded resetSignal={resetCount} />
            </div>
          </div>
          <div className="iphone-frame__home-bar" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
