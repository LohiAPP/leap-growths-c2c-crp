'use client';

import React, { useState } from 'react';

interface StarRatingProps {
  label: string;
  value?: number;
  onChange: (val: number) => void;
}

export default function StarRating({ label, value = 0, onChange }: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  return (
    <div
      className="star-row"
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 14px',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <span className="star-label" style={{ fontSize: '13px', color: 'var(--text)', flex: 1 }}>
        {label}
      </span>
      
      <div className="star-inputs" style={{ display: 'flex', gap: '6px' }}>
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = (hoverValue !== null ? hoverValue : value) >= star;
          return (
            <span
              key={star}
              onClick={() => onChange(star)}
              onMouseEnter={() => setHoverValue(star)}
              onMouseLeave={() => setHoverValue(null)}
              style={{
                fontSize: '24px',
                color: isFilled ? 'var(--gold)' : '#ccc',
                cursor: 'pointer',
                lineHeight: 1,
                transition: 'color 0.1s',
              }}
            >
              ★
            </span>
          );
        })}
      </div>
    </div>
  );
}
