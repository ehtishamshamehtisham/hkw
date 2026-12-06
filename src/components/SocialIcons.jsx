export function InstagramBrandIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#igGrad)" />
      <rect x="6.5" y="6.5" width="11" height="11" rx="3.2" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.7" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="15.8" cy="8.2" r="0.9" fill="#FFFFFF" />
    </svg>
  );
}

export function FacebookBrandIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
      <path
        d="M13.5 19v-6.2h2.1l.3-2.4h-2.4V8.9c0-.7.2-1.2 1.2-1.2h1.3V5.5c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.1-3.2 3.3v1.7H8.8v2.4h2.1V19h2.6Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function WhatsAppBrandIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="#25D366" />
      <path
        d="M12.04 5.5c-3.58 0-6.49 2.91-6.49 6.49 0 1.15.3 2.26.86 3.24l-.91 3.34 3.44-.9c.95.52 2.02.79 3.1.79 3.58 0 6.49-2.91 6.49-6.49 0-1.73-.67-3.36-1.9-4.59a6.44 6.44 0 0 0-4.59-1.88Zm3.79 9.21c-.16.45-.93.85-1.29.9-.33.05-.75.07-1.21-.08-.28-.09-.64-.21-1.1-.41-1.95-.84-3.22-2.82-3.32-2.95-.1-.13-.79-1.05-.79-2.01 0-.96.5-1.43.68-1.63.18-.19.39-.24.52-.24.13 0 .26.01.37.01.12 0 .28-.05.44.34.16.39.56 1.36.61 1.46.05.1.08.22.02.35-.07.13-.1.21-.2.33-.1.12-.21.26-.3.35-.1.1-.2.2-.09.4.12.2.5.83 1.07 1.34.74.66 1.36.86 1.56.96.2.1.31.08.43-.05.12-.13.5-.58.63-.78.13-.2.27-.16.45-.1.18.07 1.15.54 1.35.64.2.1.33.15.38.23.05.09.05.48-.11.93Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
