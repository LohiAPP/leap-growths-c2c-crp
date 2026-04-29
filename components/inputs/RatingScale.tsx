'use client';

import React from 'react';

interface RatingScaleProps {
  label: string;
  subLabel?: string;
  name: string;
  value?: number;
  color?: string;
  onChange: (val: number) => void;
}

export default function RatingScale({
  label,
  subLabel,
  name,
  value,
  color = 'var(--teal)',
  onChange,
}: RatingScaleProps) {
  return (
    <div className="rating-group" style={{ marginBottom: '14px' }}>
      <label style={{ fontSize: '13.5px', color: 'var(--text)', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
        {label} {subLabel && <span className="sub-label" style={{ fontSize: '11px', color: 'var(--muted)', fontWeight: 400, marginLeft: '4px' }}>— {subLabel}</span>}
      </label>
      
      <div className="rating-buttons" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
        {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => {
          const isChecked = value === num;
          return (
            <div key={num}>
              <input
                type="radio"
                id={`${name}_${num}`}
                name={name}
                checked={isChecked}
                onChange={() => onChange(num)}
                style={{ display: 'none' }}
              />
              <label
                htmlFor={`${name}_${num}`}
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '8px',
                  border: isChecked ? `1.5px solid ${color}` : '1.5px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: isChecked ? '#fff' : 'var(--muted)',
                  background: isChecked ? color : 'transparent',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  userSelect: 'none',
                  transform: isChecked ? 'scale(1.12)' : 'none',
                }}
              >
                {num}
              </label>
            </div>
          );
        })}
      </div>
      
      <div className="rating-legend" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
        <span style={{ fontSize: '10px', color: 'var(--muted)' }}>1 — Very Low</span>
        <span style={{ fontSize: '10px', color: 'var(--muted)' }}>5 — Average</span>
        <span style={{ fontSize: '10px', color: 'var(--muted)' }}>10 — Excellent</span>
      </div>
    </div>
  );
}
