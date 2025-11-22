import React from 'react';

/**
 * CircleOutline - A hand-drawn style circular outline component
 * Wraps child content with a decorative circle outline in specified color
 */
const CircleOutline = ({
  children,
  color = 'orange',
  size = 200,
  strokeWidth = 3,
  offset = 10
}) => {
  // Map color names to CSS variables
  const colorMap = {
    orange: 'var(--color-orange-start)',
    blue: 'var(--color-accent-blue)',
    yellow: 'var(--color-accent-yellow)',
    green: 'var(--color-accent-green)',
    dark: 'var(--color-smoke)'
  };

  const strokeColor = colorMap[color] || color;

  // Create a slightly irregular circle path for hand-drawn effect
  const radius = size / 2 - offset;
  const irregularities = [
    { angle: 0, offset: 2 },
    { angle: 45, offset: -1 },
    { angle: 90, offset: 3 },
    { angle: 135, offset: -2 },
    { angle: 180, offset: 1 },
    { angle: 225, offset: 2 },
    { angle: 270, offset: -3 },
    { angle: 315, offset: 1 }
  ];

  // Build path data for slightly irregular circle
  let pathData = '';
  for (let i = 0; i <= 360; i += 5) {
    const radian = (i * Math.PI) / 180;
    const centerX = size / 2;
    const centerY = size / 2;

    // Add small random offset for hand-drawn feel
    const randomOffset = (Math.sin(i * 0.1) * 1.5);
    const r = radius + randomOffset;

    const x = centerX + r * Math.cos(radian);
    const y = centerY + r * Math.sin(radian);

    if (i === 0) {
      pathData += `M ${x} ${y}`;
    } else {
      pathData += ` L ${x} ${y}`;
    }
  }
  pathData += ' Z';

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {/* SVG Circle Outline */}
      <svg
        viewBox={`0 0 ${size} ${size}`}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      >
        <path
          d={pathData}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Child Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: size - offset * 2,
          height: size - offset * 2,
          borderRadius: '50%',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default CircleOutline;
