'use client';

import React from 'react';
import Logo from '@/components/Logo';

interface HeaderProps {
  currentTab: number;
  totalTabs: number;
}

export default function Header({ currentTab, totalTabs }: HeaderProps) {
  const percentage = Math.round((currentTab / (totalTabs - 1)) * 100);

  return (
    <div className="site-header" style={{ background: 'var(--teal-dark)', padding: 0 }}>
      <div className="header-top" style={{ background: 'var(--gold)', padding: '8px 2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--teal-dark)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
          C2C-CRP Performance Dashboard
        </span>
      </div>
      
      <div className="header-main" style={{ padding: '2.5rem 2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <Logo size={46} />
        
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff', lineHeight: 1.2 }}>
            Self-Analysis &amp; <em style={{ color: 'var(--gold-lt)', fontStyle: 'normal' }}>Feedback</em>
          </h1>
          <p style={{ color: '#b0cdd4', fontSize: '14px', marginTop: '6px' }}>
            Honest answers here = a clearer picture of where you are and where you're heading.
          </p>
        </div>
        
        <div className="module-pills" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
          <span className="pill" style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 700, color: '#fff', background: 'var(--w1)' }}>Identity Shift</span>
          <span className="pill" style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 700, color: '#fff', background: 'var(--w2)' }}>Communication</span>
          <span className="pill" style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 700, color: '#fff', background: 'var(--w3)' }}>Emotional Intel</span>
          <span className="pill" style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 700, color: '#fff', background: 'var(--w4)' }}>Discipline &amp; Exec</span>
        </div>
        
        <div className="progress-bar-wrap" style={{ background: 'rgba(255,255,255,0.15)', height: '6px', marginTop: '20px', borderRadius: '3px' }}>
          <div
            className="progress-bar"
            style={{
              height: '6px',
              borderRadius: '3px',
              background: 'var(--gold)',
              transition: 'width 0.4s ease',
              width: `${percentage}%`,
            }}
          />
        </div>
        <div className="progress-label" style={{ fontSize: '12px', color: 'var(--gold-lt)', marginTop: '6px' }}>
          Step {currentTab + 1} of {totalTabs}
        </div>
      </div>
    </div>
  );
}
