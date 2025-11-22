import React from 'react';

/**
 * ProductPlaceholder - Styled placeholder images for products
 * Until real product photography is available
 */
const ProductPlaceholder = ({ type = 'bone' }) => {
  const renderContent = () => {
    switch (type) {
      case 'bone':
        return (
          <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%' }}>
            {/* Gradient background */}
            <defs>
              <linearGradient id="boneFill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#FF8C42', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#D9645A', stopOpacity: 1 }} />
              </linearGradient>
            </defs>

            <circle cx="100" cy="100" r="100" fill="url(#boneFill)" />

            {/* Large bone silhouette */}
            <g fill="rgba(255, 255, 255, 0.4)">
              {/* Left knob */}
              <circle cx="50" cy="100" r="25" />
              {/* Center bar */}
              <rect x="75" y="85" width="50" height="30" rx="5" />
              {/* Right knob */}
              <circle cx="150" cy="100" r="25" />
            </g>

            {/* Smoke doodles */}
            <path
              d="M 50,60 Q 45,40 55,30"
              fill="none"
              stroke="rgba(255, 255, 255, 0.3)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 150,70 Q 155,45 145,35"
              fill="none"
              stroke="rgba(255, 255, 255, 0.3)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        );

      case 'chips':
        return (
          <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%' }}>
            {/* Gradient background */}
            <defs>
              <linearGradient id="chipsFill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#FFD23F', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#FFA500', stopOpacity: 1 }} />
              </linearGradient>
            </defs>

            <circle cx="100" cy="100" r="100" fill="url(#chipsFill)" />

            {/* Scattered chip circles */}
            <circle cx="70" cy="70" r="30" fill="rgba(255, 255, 255, 0.4)" />
            <circle cx="130" cy="85" r="28" fill="rgba(255, 255, 255, 0.35)" />
            <circle cx="90" cy="130" r="25" fill="rgba(255, 255, 255, 0.4)" />
            <circle cx="140" cy="130" r="22" fill="rgba(255, 255, 255, 0.3)" />
            <circle cx="60" cy="110" r="20" fill="rgba(255, 255, 255, 0.35)" />

            {/* Decorative lines */}
            <path
              d="M 40,40 Q 80,30 120,50"
              fill="none"
              stroke="rgba(255, 255, 255, 0.25)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        );

      case 'mix':
        return (
          <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%' }}>
            {/* Gradient background */}
            <defs>
              <linearGradient id="mixFill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#4FC3F7', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#FF6B35', stopOpacity: 1 }} />
              </linearGradient>
            </defs>

            <circle cx="100" cy="100" r="100" fill="url(#mixFill)" />

            {/* Bowl outline */}
            <path
              d="M 60,100 Q 50,130 100,140 Q 150,130 140,100"
              fill="none"
              stroke="rgba(255, 255, 255, 0.4)"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Mixed treat shapes inside */}
            {/* Bone shape */}
            <circle cx="80" cy="115" r="8" fill="rgba(255, 255, 255, 0.4)" />
            <rect x="88" y="110" width="12" height="10" rx="2" fill="rgba(255, 255, 255, 0.4)" />
            <circle cx="104" cy="115" r="8" fill="rgba(255, 255, 255, 0.4)" />

            {/* Chip shapes */}
            <circle cx="110" cy="105" r="7" fill="rgba(255, 255, 255, 0.35)" />
            <circle cx="120" cy="110" r="6" fill="rgba(255, 255, 255, 0.35)" />

            {/* Scattered doodle */}
            <path
              d="M 70,60 Q 90,50 100,65"
              fill="none"
              stroke="rgba(255, 255, 255, 0.25)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%' }}>
            <circle cx="100" cy="100" r="100" fill="var(--color-accent-blue)" opacity="0.1" />
            <text
              x="100"
              y="100"
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="24"
              fill="var(--color-text)"
              opacity="0.5"
            >
              Imagen
            </text>
          </svg>
        );
    }
  };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        borderRadius: '50%'
      }}
    >
      {renderContent()}
    </div>
  );
};

export default ProductPlaceholder;
