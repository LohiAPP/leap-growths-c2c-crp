'use client';

import React from 'react';
import RatingScale from '../inputs/RatingScale';
import OpenField from '../inputs/OpenField';

interface Habit {
  habit: string;
  status: string;
}

interface Week4Props {
  ratings: Record<string, number>;
  eisenhower: { q1: string; q2: string; q3: string; q4: string; };
  habits: Habit[];
  smartGoal: string;
  priorityAction: string;
  updateRating: (key: string, val: number) => void;
  updateEisenhower: (key: 'q1' | 'q2' | 'q3' | 'q4', val: string) => void;
  updateHabit: (idx: number, key: 'habit' | 'status', val: string) => void;
  updateSmartGoal: (val: string) => void;
  updatePriorityAction: (val: string) => void;
}

export default function Week4({
  ratings,
  eisenhower,
  habits,
  smartGoal,
  priorityAction,
  updateRating,
  updateEisenhower,
  updateHabit,
  updateSmartGoal,
  updatePriorityAction,
}: Week4Props) {
  const ratingItems = [
    { key: "w4_time", label: "Time Mastery", sub: "I use the Eisenhower Matrix to prioritise my day" },
    { key: "w4_habits", label: "Habit Execution", sub: "My 5 core professional habits are consistent this week" },
    { key: "w4_goals", label: "Career Clarity", sub: "I have a clear SMART+ goal and action plan" },
    { key: "w4_road", label: "90-Day Roadmap", sub: "I have a written plan and am executing on Phase 1" },
    { key: "w4_atomic", label: "Atomic Habits", sub: "I use the 4-law system to build and break habits" },
  ];

  return (
    <div className="section active" style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <div className="sec-header" style={{ background: 'var(--w4)', borderRadius: '16px', padding: '1.5rem 1.8rem', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden', color: '#fff' }}>
        <div className="week-tag" style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)' }}>Week 4 — Module 04</div>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '4px 0' }}>Discipline, Growth &amp; Execution Reflection</h2>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.82)', fontStyle: 'italic' }}>How are your habits, time management, and career direction taking shape?</p>
        <span className="outcome-badge" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)', padding: '5px 14px', borderRadius: '20px', fontSize: '12px', color: '#fff', marginTop: '10px' }}>Outcome: You execute like a top performer every day</span>
      </div>

      <div className="card mod-accent" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderLeft: '4px solid var(--w4)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <span className="mod-tag" style={{ display: 'inline-block', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 800, background: 'var(--w4-bg)', color: 'var(--w4)', marginBottom: '10px' }}>Execution</span>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>Discipline &amp; Execution Self-Rating</div>
        <div className="card-sub" style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>1 = Not yet practising this, 10 = This is now a consistent habit</div>
        
        {ratingItems.map((item) => (
          <RatingScale
            key={item.key}
            name={item.key}
            label={item.label}
            subLabel={item.sub}
            value={ratings[item.key]}
            color="var(--w4)"
            onChange={(val) => updateRating(item.key, val)}
          />
        ))}
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>Eisenhower Matrix — This Week's Audit</div>
        <div className="card-sub" style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>List 2 tasks in each quadrant from your actual week</div>
        
        <div className="swot-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
          <div style={{ background: 'var(--bg)', border: '1.5px solid #F1948A', borderRadius: '8px', padding: '12px' }}>
            <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px', color: '#C0392B' }}>Q1 — DO NOW (Urgent + Important)</div>
            <textarea placeholder="Tasks you needed to handle immediately..." value={eisenhower.q1} onChange={(e) => updateEisenhower('q1', e.target.value)} style={{ width: '100%', border: 'none', background: 'transparent', fontSize: '13px', color: 'var(--text)', fontFamily: 'inherit', resize: 'none', minHeight: '70px', outline: 'none' }} />
          </div>
          <div style={{ background: 'var(--bg)', border: '1.5px solid #82E0AA', borderRadius: '8px', padding: '12px' }}>
            <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px', color: '#1E8449' }}>Q2 — SCHEDULE (Important, Not Urgent)</div>
            <textarea placeholder="Learning, relationships, planning — did you block time?" value={eisenhower.q2} onChange={(e) => updateEisenhower('q2', e.target.value)} style={{ width: '100%', border: 'none', background: 'transparent', fontSize: '13px', color: 'var(--text)', fontFamily: 'inherit', resize: 'none', minHeight: '70px', outline: 'none' }} />
          </div>
          <div style={{ background: 'var(--bg)', border: '1.5px solid #F5CBA7', borderRadius: '8px', padding: '12px' }}>
            <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px', color: '#E67E22' }}>Q3 — DELEGATE (Urgent, Not Important)</div>
            <textarea placeholder="Requests from others that stole your time..." value={eisenhower.q3} onChange={(e) => updateEisenhower('q3', e.target.value)} style={{ width: '100%', border: 'none', background: 'transparent', fontSize: '13px', color: 'var(--text)', fontFamily: 'inherit', resize: 'none', minHeight: '70px', outline: 'none' }} />
          </div>
          <div style={{ background: 'var(--bg)', border: '1.5px solid #BDC3C7', borderRadius: '8px', padding: '12px' }}>
            <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '6px', color: '#7F8C8D' }}>Q4 — ELIMINATE (Not Urgent, Not Important)</div>
            <textarea placeholder="What did you catch yourself doing that added no value?" value={eisenhower.q4} onChange={(e) => updateEisenhower('q4', e.target.value)} style={{ width: '100%', border: 'none', background: 'transparent', fontSize: '13px', color: 'var(--text)', fontFamily: 'inherit', resize: 'none', minHeight: '70px', outline: 'none' }} />
          </div>
        </div>
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>My 5 Core Habits — Commitment Card</div>
        <div className="card-sub" style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>Write the 5 professional habits you are committing to for the next 90 days</div>
        
        {habits.map((h, i) => (
          <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--w4)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '13px', flexShrink: 0 }}>
              {i + 1}
            </div>
            <input
              type="text"
              placeholder={`Habit ${i + 1}`}
              value={h.habit}
              onChange={(e) => updateHabit(i, 'habit', e.target.value)}
              style={{ flex: 1, padding: '8px 12px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '13px', fontFamily: 'inherit' }}
            />
            <select
              value={h.status}
              onChange={(e) => updateHabit(i, 'status', e.target.value)}
              style={{ padding: '8px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '12px' }}
            >
              <option>Not started</option>
              <option>Day 1–7</option>
              <option>Going strong</option>
              <option>Consistent!</option>
            </select>
          </div>
        ))}
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>SMART+ Career Goal</div>
        <OpenField label="Write your SMART+ 1-year career goal (be as specific as possible)" placeholder="By [date], I will [specific outcome] in [specific role/company type/city] because [your WHY]..." value={smartGoal} rows={3} onChange={updateSmartGoal} />
        <OpenField label="Your 90-Day Priority Action (the single most important thing you will do in the next 90 days)" placeholder="My #1 priority action is..." value={priorityAction} rows={2} onChange={updatePriorityAction} />
      </div>
    </div>
  );
}
