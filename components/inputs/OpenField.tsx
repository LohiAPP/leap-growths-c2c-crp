'use client';

import React from 'react';

interface OpenFieldProps {
  label: string;
  placeholder?: string;
  value?: string;
  rows?: number;
  onChange: (val: string) => void;
}

export default function OpenField({
  label,
  placeholder,
  value = '',
  rows = 3,
  onChange,
}: OpenFieldProps) {
  return (
    <div className="open-group" style={{ marginBottom: '18px' }}>
      <label style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text)', display: 'block', marginBottom: '8px' }}>
        {label}
      </label>
      <textarea
        placeholder={placeholder}
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '10px 12px',
          border: '1.5px solid var(--border)',
          borderRadius: '8px',
          fontSize: '13.5px',
          color: 'var(--text)',
          fontFamily: 'inherit',
          resize: 'vertical',
          minHeight: '80px',
          background: 'var(--bg)',
          transition: 'border-color 0.2s',
          outline: 'none',
        }}
        onFocus={(e) => {
          e.target.style.borderColor = 'var(--teal)';
          e.target.style.background = '#fff';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = 'var(--border)';
          e.target.style.background = 'var(--bg)';
        }}
      />
    </div>
  );
}
