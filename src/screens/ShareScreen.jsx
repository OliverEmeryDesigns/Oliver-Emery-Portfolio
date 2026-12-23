import { useEffect, useState } from 'react';
import ScreenHeader from '../components/ScreenHeader';

export default function ShareScreen({ goBack, showBack }) {
  const [url, setUrl] = useState('');
  const [qrKey, setQrKey] = useState(0);

  useEffect(() => {
    const host = window.location.hostname;
    const isLocal = host === 'localhost' || host === '127.0.0.1';

    if (!isLocal) {
      setUrl(`${window.location.origin}/diagnose`);
      return;
    }

    fetch(`/network-url.txt?t=${Date.now()}`)
      .then((r) => (r.ok ? r.text() : ''))
      .then((text) => {
        const networkUrl = text.trim();
        if (networkUrl) setUrl(networkUrl);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (url) setQrKey((k) => k + 1);
  }, [url]);

  return (
    <div className="screen">
      <ScreenHeader title="Share app" onBack={goBack} showBack={showBack} />
      <div className="content share-content">
        <p className="eyebrow">Open on a phone</p>
        <h2>Scan to continue</h2>
        <p className="lead">
          Use the same Wi‑Fi network as this computer while the app is running.
        </p>

        <div className="share-qr-wrap">
          {url ? (
            <img
              key={qrKey}
              className="share-qr"
              src={`/share-qr.png?t=${qrKey}`}
              alt="QR code to open the diagnostic app"
            />
          ) : (
            <p className="share-hint">
              Start the app with <code>npm run dev</code> on your computer first — the QR code
              will appear here.
            </p>
          )}
        </div>

        {url && (
          <div className="share-url-box">
            <span className="share-url-label">Or open this link</span>
            <a className="share-url" href={url}>
              {url}
            </a>
          </div>
        )}

        <ol className="share-steps">
          <li>Run <code>npm run dev</code> on your PC and leave it running.</li>
          <li>Connect your phone to the same Wi‑Fi.</li>
          <li>Scan the QR code, or tap the link above.</li>
        </ol>
      </div>
    </div>
  );
}
