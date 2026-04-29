'use client';

import React from 'react';

interface SWOTValues {
  strengths: string;
  weaknesses: string;
  opportunities: string;
  threats: string;
}

interface SWOTGridProps {
  values: SWOTValues;
  onChange: (key: keyof SWOTValues, val: string) => void;
}

export default function SWOTGrid({ values, onChange }: SWOTGridProps) {
  const quadrants = [
    { key: 'strengths' as const, label: 'S — Strengths', color: '#0A6B4D', border: '#82E0AA', placeholder: 'What do you do effortlessly? What compliments do you receive most?' },
    { key: 'weaknesses' as const, label: 'W — Weaknesses', color: '#A93226', border: '#F1948A', placeholder: 'Feedback you keep resisting? Skills gaps for your dream role?' },
    { key: 'opportunities' as const, label: 'O — Opportunities', color: '#1A5276', border: '#7FB3D3', placeholder: 'Industry trends? Certifications? Connections to leverage?' },
    { key: 'threats' as const, label: 'T — Threats', color: '#9A6B00', border: '#F5CBA7', placeholder: 'Competition? Habits that will show up on Day 1? Limiting beliefs?' },
  ];

  return (
    <div className="swot-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
      {quadrants.map((q) => (
        <div
          key={q.key}
          className={`swot-q swot-${q.key.charAt(0)}`}
          style={{
            background: 'var(--bg)',
            border: `1.5px solid ${q.border}`,
            borderRadius: '8px',
            padding: '12px',
          }}
        >
          <div
            className="swot-label"
            style={{
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: '6px',
              color: q.color,
            }}
          >
            {q.label}
          </div>
          <textarea
            placeholder={q.placeholder}
            value={values[q.key]}
            onChange={(e) => onChange(q.key, e.target.value)}
            style={{
              width: '100%',
              border: 'none',
              background: 'transparent',
              fontSize: '13px',
              color: 'var(--text)',
              fontFamily: 'inherit',
              resize: 'none',
              minHeight: '70px',
              outline: 'none',
            }}
          />
        </div>
      ))}
    </div>
  );
}
