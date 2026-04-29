'use client';

import React from 'react';

interface Option {
  value: string;
  label: string;
}

interface MCQGroupProps {
  label: string;
  name: string;
  options: Option[];
  value?: string;
  onChange: (val: string) => void;
}

export default function MCQGroup({
  label,
  name,
  options,
  value,
  onChange,
}: MCQGroupProps) {
  return (
    <div className="mcq-group" style={{ marginBottom: '18px' }}>
      <div className="q-text" style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text)', marginBottom: '10px' }}>
        {label}
      </div>
      <div className="mcq-options" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '8px' }}>
        {options.map((opt, i) => {
          const isChecked = value === opt.value;
          const optId = `${name}_${i}_${opt.value}`;
          return (
            <div key={opt.value}>
              <input
                type="radio"
                id={optId}
                name={name}
                checked={isChecked}
                onChange={() => onChange(opt.value)}
                style={{ display: 'none' }}
              />
              <label
                htmlFor={optId}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  padding: '9px 12px',
                  border: isChecked ? '1.5px solid var(--teal)' : '1.5px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: '13px',
                  color: 'var(--text)',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  background: isChecked ? 'var(--teal-light)' : 'var(--bg)',
                }}
              >
                <span
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    border: isChecked ? '2px solid var(--teal)' : '2px solid var(--border)',
                    background: isChecked ? 'var(--teal)' : 'transparent',
                    boxShadow: isChecked ? 'inset 0 0 0 3px var(--white)' : 'none',
                    flexShrink: 0,
                    marginTop: '1px',
                    transition: 'all 0.15s',
                  }}
                />
                {opt.label}
              </label>
            </div>
          );
        })}
      </div>
    </div>
  );
}
