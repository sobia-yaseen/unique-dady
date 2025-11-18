import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 250 64"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Unique Dady Logo"
  >
    {/* Monogram Icon */}
    <g transform="translate(0, 0)">
        <g fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
            {/* U shape */}
            <path d="M12 12 V 40 A 12 12 0 0 0 36 40 V 12" />
            {/* D shape */}
            <path d="M36 12 V 52" />
            <path d="M36 12 A 20 20 0 0 1 36 52" />
        </g>
    </g>
    
    {/* Text */}
    <text
      x="75"
      y="42"
      fontFamily="Inter, sans-serif"
      fontSize="32"
      fill="currentColor"
      letterSpacing="-0.5"
    >
      <tspan fontWeight="600">Unique</tspan>
      <tspan fontWeight="800">Dady</tspan>
    </text>
  </svg>
);

export default Logo;