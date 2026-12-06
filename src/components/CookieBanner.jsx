import { useEffect, useState } from 'react';

const STORAGE_KEY = 'hkw_cookie_consent';

export default function CookieBanner({ onOpenPrivacy }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice) => {
    window.localStorage.setItem(STORAGE_KEY, choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside className="cookie-banner" role="dialog" aria-label="Cookie Preferences">
      <div className="cookie-copy">
        <div className="cookie-eyebrow">COOKIE NOTICE</div>
        <p className="cookie-text">
          We use cookies to enhance your browsing experience and support equipment inquiry
          preferences. Read our{' '}
          <button type="button" className="cookie-policy-link" onClick={onOpenPrivacy}>
            Privacy Policy
          </button>
          .
        </p>
      </div>

      <div className="cookie-actions">
        <button
          type="button"
          className="cookie-btn-secondary"
          onClick={() => handleChoice('essential')}
        >
          Essential Only
        </button>
        <button
          type="button"
          className="cookie-btn-primary"
          onClick={() => handleChoice('all')}
        >
          Accept All
        </button>
      </div>
    </aside>
  );
}

