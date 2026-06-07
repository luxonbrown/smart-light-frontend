import React from 'react';

export default function Logo({ size = 40, showRing = false }) {
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      {showRing && (
        <span className="absolute inset-0 rounded-full border-2 border-yellow-400/40 animate-ping" style={{ animationDuration: '2s' }} />
      )}
      <svg
        width={size * 0.6}
        height={size * 0.6}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        <path
          d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7z"
          fill="currentColor"
        />
        <path
          d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1z"
          fill="currentColor"
          opacity="0.7"
        />
        <path
          d="M12 6c-1.66 0-3 1.34-3 3h2c0-.55.45-1 1-1s1 .45 1 1c0 1-1.5 1.5-1.5 3.5h2c0-1 1.5-1.5 1.5-3.5C15 7.34 13.66 6 12 6z"
          fill="white"
          opacity="0.9"
        />
      </svg>
    </div>
  );
}
