import React from 'react';

/**
 * Squiggle - A wavy line decoration
 */
export const Squiggle = ({
  color = 'var(--color-orange-start)',
  width = 100,
  height = 60,
  rotation = 0,
  animated = false
}) => {
  const animationClass = animated ? 'animate-wiggle' : '';
  return (
    <svg
      viewBox="0 0 100 60"
      width={width}
      height={height}
      style={{ transform: `rotate(${rotation}deg)` }}
      className={animationClass}
      aria-hidden="true"
    >
      <path
        d="M 5,30 Q 25,10 45,30 T 95,30"
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * Zigzag - An angular zigzag line
 */
export const Zigzag = ({
  color = 'var(--color-orange-start)',
  width = 80,
  height = 50,
  rotation = 0
}) => {
  return (
    <svg
      viewBox="0 0 80 50"
      width={width}
      height={height}
      style={{ transform: `rotate(${rotation}deg)` }}
      aria-hidden="true"
    >
      <path
        d="M 10,10 L 20,40 L 30,10 L 40,40 L 50,10 L 60,40 L 70,10"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * Dots - Scattered dot pattern
 */
export const Dots = ({
  color = 'var(--color-orange-start)',
  count = 5,
  size = 6,
  width = 100,
  height = 100
}) => {
  const dots = Array.from({ length: count }).map((_, i) => {
    const x = Math.random() * 80 + 10;
    const y = Math.random() * 80 + 10;
    return { x, y };
  });

  return (
    <svg
      viewBox="0 0 100 100"
      width={width}
      height={height}
      aria-hidden="true"
    >
      {dots.map((dot, i) => (
        <circle
          key={i}
          cx={dot.x}
          cy={dot.y}
          r={size / 2}
          fill={color}
          opacity="0.8"
        />
      ))}
    </svg>
  );
};

/**
 * Star - Simple star shape
 */
export const Star = ({
  color = 'var(--color-accent-yellow)',
  size = 40,
  rotation = 0
}) => {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      style={{ transform: `rotate(${rotation}deg)` }}
      aria-hidden="true"
    >
      <path
        d="M 50,10 L 61,40 L 90,40 L 68,60 L 79,90 L 50,70 L 21,90 L 32,60 L 10,40 L 39,40 Z"
        fill={color}
      />
    </svg>
  );
};

/**
 * Bone - Dog bone outline
 */
export const Bone = ({
  color = 'var(--color-orange-start)',
  size = 60,
  rotation = 0
}) => {
  return (
    <svg
      viewBox="0 0 100 50"
      width={size}
      height={size * 0.5}
      style={{ transform: `rotate(${rotation}deg)` }}
      aria-hidden="true"
    >
      {/* Left knob */}
      <circle cx="15" cy="25" r="12" fill="none" stroke={color} strokeWidth="2" />
      {/* Center bar */}
      <rect x="25" y="20" width="50" height="10" fill="none" stroke={color} strokeWidth="2" />
      {/* Right knob */}
      <circle cx="85" cy="25" r="12" fill="none" stroke={color} strokeWidth="2" />
    </svg>
  );
};

/**
 * PawPrint - Paw print outline
 */
export const PawPrint = ({
  color = 'var(--color-orange-start)',
  size = 50,
  rotation = 0
}) => {
  return (
    <svg
      viewBox="0 0 100 120"
      width={size}
      height={size * 1.2}
      style={{ transform: `rotate(${rotation}deg)` }}
      aria-hidden="true"
    >
      {/* Main pad */}
      <ellipse cx="50" cy="85" rx="18" ry="25" fill="none" stroke={color} strokeWidth="2" />
      {/* Top left toe */}
      <circle cx="25" cy="35" r="12" fill="none" stroke={color} strokeWidth="2" />
      {/* Top center-left toe */}
      <circle cx="40" cy="15" r="12" fill="none" stroke={color} strokeWidth="2" />
      {/* Top center-right toe */}
      <circle cx="60" cy="15" r="12" fill="none" stroke={color} strokeWidth="2" />
      {/* Top right toe */}
      <circle cx="75" cy="35" r="12" fill="none" stroke={color} strokeWidth="2" />
    </svg>
  );
};

/**
 * CurvedArrow - Pointing arrow decoration
 */
export const CurvedArrow = ({
  color = 'var(--color-accent-blue)',
  size = 50,
  direction = 'right' // 'right', 'left', 'up', 'down'
}) => {
  const rotations = {
    right: 0,
    down: 90,
    left: 180,
    up: 270
  };

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      style={{ transform: `rotate(${rotations[direction]}deg)` }}
      aria-hidden="true"
    >
      {/* Curved line */}
      <path
        d="M 20,80 Q 50,20 80,30"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Arrow head */}
      <path
        d="M 80,30 L 75,45 L 90,40 Z"
        fill={color}
      />
    </svg>
  );
};

export default {
  Squiggle,
  Zigzag,
  Dots,
  Star,
  Bone,
  PawPrint,
  CurvedArrow
};
