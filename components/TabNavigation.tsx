'use client';

import React from 'react';

interface TabNavigationProps {
  currentTab: number;
  onSelectTab: (idx: number) => void;
}

export default function TabNavigation({ currentTab, onSelectTab }: TabNavigationProps) {
  const tabs = [
    'Part A: Self-Analysis',
    'Week 1 Reflect',
    'Week 2 Reflect',
    'Week 3 Reflect',
    'Week 4 Reflect',
    'Session Feedback',
  ];

  return (
    <div className="tabs" style={{ display: 'flex', background: 'var(--white)', borderBottom: '2px solid var(--border)', padding: '0 2rem', overflowX: 'auto' }}>
      {tabs.map((tab, idx) => {
        const isActive = idx === currentTab;
        return (
          <div
            key={idx}
            className={`tab ${isActive ? 'active' : ''}`}
            onClick={() => onSelectTab(idx)}
            style={{
              padding: '14px 20px',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
              borderBottom: isActive ? '3px solid var(--teal)' : '3px solid transparent',
              color: isActive ? 'var(--teal)' : 'var(--muted)',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
              marginBottom: '-2px',
              background: isActive ? 'rgba(10,92,107,0.05)' : 'transparent',
            }}
          >
            {tab}
          </div>
        );
      })}
    </div>
  );
}
