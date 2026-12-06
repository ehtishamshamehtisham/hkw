import { useState } from 'react';

const EXTENSIONS = ['jpg', 'png', 'webp'];

export default function EquipmentIllustration({ id, category, alt }) {
  const [extIndex, setExtIndex] = useState(0);

  if (id && extIndex < EXTENSIONS.length) {
    return (
      <img
        src={`/images/${id}.${EXTENSIONS[extIndex]}`}
        alt={alt || id}
        className="product-studio-photo"
        onError={() => setExtIndex((prev) => prev + 1)}
      />
    );
  }

  return <StudioRender category={category} />;
}

function StudioRender({ category }) {
  const teal = '#123C3A';
  const terracotta = '#C56648';
  const ink = '#272B29';

  return (
    <svg width="160" height="132" viewBox="0 0 160 132" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ssBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#D7D5CC" />
          <stop offset="100%" stopColor="#A9A79B" />
        </linearGradient>
        <linearGradient id="ssDark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#353B38" />
          <stop offset="100%" stopColor="#1B1F1D" />
        </linearGradient>
        <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#123C3A" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#123C3A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="80" cy="118" rx="56" ry="8" fill="url(#floorShadow)" />

      {category === 'bakery' && (
        <g>
          <rect x="26" y="14" width="108" height="94" rx="4" fill="url(#ssBody)" stroke={teal} strokeWidth="1.6" />
          <rect x="34" y="22" width="72" height="22" rx="2" fill="url(#ssDark)" stroke={ink} strokeWidth="1" />
          <rect x="34" y="50" width="72" height="22" rx="2" fill="url(#ssDark)" stroke={ink} strokeWidth="1" />
          <rect x="34" y="78" width="72" height="22" rx="2" fill="url(#ssDark)" stroke={ink} strokeWidth="1" />
          <rect x="40" y="27" width="60" height="12" rx="1" fill={terracotta} fillOpacity="0.22" />
          <rect x="40" y="55" width="60" height="12" rx="1" fill={terracotta} fillOpacity="0.22" />
          <rect x="40" y="83" width="60" height="12" rx="1" fill={terracotta} fillOpacity="0.22" />
          <circle cx="120" cy="30" r="4" fill={terracotta} />
          <circle cx="120" cy="58" r="4" fill={terracotta} />
          <circle cx="120" cy="86" r="4" fill={teal} />
          <rect x="36" y="108" width="8" height="9" fill={ink} />
          <rect x="116" y="108" width="8" height="9" fill={ink} />
        </g>
      )}

      {category === 'cooking' && (
        <g>
          <path d="M22 28H138V50H22V28Z" fill="url(#ssBody)" stroke={teal} strokeWidth="1.4" />
          <rect x="22" y="50" width="116" height="44" rx="3" fill="url(#ssBody)" stroke={teal} strokeWidth="1.6" />
          <rect x="32" y="68" width="96" height="22" rx="2" fill="url(#ssDark)" />
          <rect x="30" y="42" width="26" height="8" rx="1" fill={ink} />
          <rect x="67" y="42" width="26" height="8" rx="1" fill={ink} />
          <rect x="104" y="42" width="26" height="8" rx="1" fill={ink} />
          <circle cx="43" cy="59" r="4" fill={terracotta} />
          <circle cx="80" cy="59" r="4" fill={terracotta} />
          <circle cx="117" cy="59" r="4" fill={terracotta} />
          <rect x="30" y="94" width="7" height="22" fill="url(#ssBody)" stroke={ink} strokeWidth="1" />
          <rect x="123" y="94" width="7" height="22" fill="url(#ssBody)" stroke={ink} strokeWidth="1" />
        </g>
      )}

      {category === 'washing' && (
        <g>
          <rect x="20" y="24" width="120" height="20" fill="url(#ssBody)" stroke={teal} strokeWidth="1.4" />
          <rect x="20" y="44" width="120" height="36" rx="2" fill="url(#ssBody)" stroke={teal} strokeWidth="1.6" />
          <rect x="28" y="50" width="32" height="24" rx="2" fill="#B8B6AA" fillOpacity="0.45" stroke={ink} strokeWidth="1" />
          <rect x="64" y="50" width="32" height="24" rx="2" fill="#B8B6AA" fillOpacity="0.45" stroke={ink} strokeWidth="1" />
          <rect x="100" y="50" width="32" height="24" rx="2" fill="#B8B6AA" fillOpacity="0.45" stroke={ink} strokeWidth="1" />
          <path d="M80 44V26C80 20 88 20 88 26" stroke={teal} strokeWidth="2.4" strokeLinecap="round" />
          <rect x="28" y="80" width="7" height="36" fill="url(#ssBody)" stroke={ink} strokeWidth="1" />
          <rect x="125" y="80" width="7" height="36" fill="url(#ssBody)" stroke={ink} strokeWidth="1" />
          <line x1="28" y1="102" x2="132" y2="102" stroke={ink} strokeWidth="2" />
        </g>
      )}

      {category === 'display' && (
        <g>
          <path d="M30 22H130L136 74H24L30 22Z" fill="#FFFFFF" fillOpacity="0.72" stroke={teal} strokeWidth="1.8" />
          <line x1="28" y1="40" x2="132" y2="40" stroke={terracotta} strokeWidth="2" />
          <line x1="26" y1="56" x2="134" y2="56" stroke={teal} strokeWidth="2" />
          <rect x="24" y="74" width="112" height="38" rx="3" fill="url(#ssDark)" stroke={teal} strokeWidth="1.6" />
          <rect x="34" y="84" width="92" height="18" rx="1" fill="#123C3A" fillOpacity="0.5" />
          <circle cx="80" cy="93" r="4" fill={terracotta} />
        </g>
      )}

      {category === 'tables' && (
        <g>
          <rect x="28" y="22" width="104" height="8" rx="2" fill="url(#ssBody)" stroke={teal} strokeWidth="1.4" />
          <rect x="36" y="30" width="5" height="26" fill={ink} />
          <rect x="119" y="30" width="5" height="26" fill={ink} />
          <rect x="20" y="56" width="120" height="10" rx="2" fill="url(#ssBody)" stroke={teal} strokeWidth="1.6" />
          <rect x="28" y="66" width="7" height="50" fill="url(#ssBody)" stroke={ink} strokeWidth="1" />
          <rect x="125" y="66" width="7" height="50" fill="url(#ssBody)" stroke={ink} strokeWidth="1" />
          <rect x="28" y="96" width="104" height="5" fill={ink} />
        </g>
      )}

      {category === 'cooling' && (
        <g>
          <rect x="34" y="12" width="92" height="98" rx="4" fill="url(#ssBody)" stroke={teal} strokeWidth="1.8" />
          <rect x="34" y="12" width="92" height="16" rx="3" fill="url(#ssDark)" />
          <rect x="66" y="17" width="28" height="6" rx="1" fill={terracotta} />
          <line x1="80" y1="28" x2="80" y2="110" stroke={ink} strokeWidth="1.5" />
          <line x1="34" y1="69" x2="126" y2="69" stroke={ink} strokeWidth="1.5" />
          <rect x="72" y="42" width="3" height="16" rx="1" fill={teal} />
          <rect x="85" y="42" width="3" height="16" rx="1" fill={teal} />
          <rect x="72" y="80" width="3" height="16" rx="1" fill={teal} />
          <rect x="85" y="80" width="3" height="16" rx="1" fill={teal} />
          <circle cx="46" cy="114" r="4" fill={ink} />
          <circle cx="114" cy="114" r="4" fill={ink} />
        </g>
      )}

      {(category === 'trolleys' || category === 'arabian') && (
        <g>
          <rect x="32" y="16" width="96" height="82" rx="4" fill="url(#ssBody)" stroke={teal} strokeWidth="1.6" />
          <rect x="42" y="26" width="36" height="46" rx="2" fill="url(#ssDark)" />
          <rect x="52" y="30" width="16" height="38" rx="4" fill={terracotta} fillOpacity="0.65" />
          <rect x="86" y="28" width="32" height="20" rx="2" fill="#B8B6AA" fillOpacity="0.4" stroke={ink} strokeWidth="1" />
          <circle cx="94" cy="64" r="4" fill={terracotta} />
          <circle cx="110" cy="64" r="4" fill={teal} />
          <rect x="40" y="98" width="7" height="16" fill={ink} />
          <rect x="113" y="98" width="7" height="16" fill={ink} />
        </g>
      )}
    </svg>
  );
}
