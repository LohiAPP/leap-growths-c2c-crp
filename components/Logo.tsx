'use client';

import React from 'react';

export default function Logo({ size = 50, textColor }: { size?: number; textColor?: string }) {
  const mainColor = textColor || '#ffffff';
  const subColor = textColor ? `${textColor}aa` : '#b0cdd4';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
      {/* SVG Icon */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ filter: 'drop-shadow(0px 4px 12px rgba(15, 76, 129, 0.2))' }}
      >
        <defs>
          <linearGradient id="boxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2cb1bc" />
            <stop offset="100%" stopColor="#0f4c81" />
          </linearGradient>
        </defs>

        {/* Rounded square background */}
        <rect width="100" height="100" rx="24" fill="url(#boxGrad)" />

        {/* Lower checkmark/rising arrow */}
        <path
          d="M25 55L40 68C40 68 55 45 75 32"
          stroke="white"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M60 32H75V47"
          stroke="white"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

      </svg>

      {/* Typography */}
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
        <div style={{ display: 'flex', alignItems: 'baseline' }}>
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: '28px',
              fontWeight: 800,
              color: mainColor,
              letterSpacing: '-0.5px',
            }}
          >
            leap
          </span>
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: '28px',
              fontWeight: 400,
              color: mainColor,
              letterSpacing: '-0.5px',
            }}
          >
            Growths
          </span>
          <span
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: '24px',
              fontWeight: 500,
              color: '#2cb1bc',
              marginLeft: '8px',
              fontStyle: 'italic',
            }}
          >
            Academy
          </span>
        </div>
        <span
          style={{
            fontSize: '11px',
            color: subColor,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            fontWeight: 700,
            marginTop: '4px',
          }}
        >
          Learn | Evolve | Apply | Progress
        </span>
      </div>
    </div>
  );
}
