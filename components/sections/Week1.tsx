'use client';

import React from 'react';
import RatingScale from '../inputs/RatingScale';
import SWOTGrid from '../inputs/SWOTGrid';
import OpenField from '../inputs/OpenField';

interface Week1Props {
  ratings: Record<string, number>;
  swot: { strengths: string; weaknesses: string; opportunities: string; threats: string; };
  limitingBeliefs: { b1: string; r1: string; b2: string; r2: string; };
  ownership: string;
  updateRating: (key: string, val: number) => void;
  updateSWOT: (key: 'strengths' | 'weaknesses' | 'opportunities' | 'threats', val: string) => void;
  updateBeliefs: (key: 'b1' | 'r1' | 'b2' | 'r2', val: string) => void;
  updateOwnership: (val: string) => void;
}

export default function Week1({
  ratings,
  swot,
  limitingBeliefs,
  ownership,
  updateRating,
  updateSWOT,
  updateBeliefs,
  updateOwnership,
}: Week1Props) {
  const ratingItems = [
    { key: "w1_mindset", label: "Mindset Shift", sub: "I think more like a professional than a student" },
    { key: "w1_aware", label: "Self-Awareness", sub: "I know my strengths, weaknesses, and blind spots clearly" },
    { key: "w1_own", label: "Ownership", sub: "I take responsibility for my outcomes without excuses" },
    { key: "w1_belief", label: "Limiting Belief Work", sub: "I have identified and begun reframing my limiting beliefs" },
  ];

  return (
    <div className="section active" style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <div className="sec-header" style={{ background: 'var(--w1)', borderRadius: '16px', padding: '1.5rem 1.8rem', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden', color: '#fff' }}>
        <div className="week-tag" style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)' }}>Week 1 — Module 01</div>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '4px 0' }}>Identity Shift Reflection</h2>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.82)', fontStyle: 'italic' }}>How has your sense of professional identity shifted this week?</p>
        <span className="outcome-badge" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)', padding: '5px 14px', borderRadius: '20px', fontSize: '12px', color: '#fff', marginTop: '10px' }}>Outcome: You know WHO you are as a professional</span>
      </div>

      <div className="card mod-accent" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderLeft: '4px solid var(--w1)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <span className="mod-tag" style={{ display: 'inline-block', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 800, background: 'var(--w1-bg)', color: 'var(--w1)', marginBottom: '10px' }}>Mindset</span>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>Student → Professional Mindset Switch</div>
        <div className="card-sub" style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>Rate how much this mindset shift has happened for you (1 = not at all, 10 = completely shifted)</div>
        
        {ratingItems.map((item) => (
          <RatingScale
            key={item.key}
            name={item.key}
            label={item.label}
            subLabel={item.sub}
            value={ratings[item.key]}
            color="var(--w1)"
            onChange={(val) => updateRating(item.key, val)}
          />
        ))}
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>Your Personal SWOT Analysis</div>
        <div className="card-sub" style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>Complete each quadrant — be brutally honest. This is the foundation of your professional identity.</div>
        <SWOTGrid values={swot} onChange={updateSWOT} />
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>Limiting Belief Reframe</div>
        <div className="card-sub" style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>Write your top 2 limiting beliefs and then reframe each one</div>
        
        <OpenField label="Limiting Belief #1 (write it exactly as it sounds in your head)" placeholder="e.g. 'I'm not good at speaking in public'" value={limitingBeliefs.b1} onChange={(val) => updateBeliefs('b1', val)} />
        <OpenField label="Reframe of Belief #1 (make it empowering and true)" placeholder="e.g. 'I haven't practised enough yet — and practice is available to me right now'" value={limitingBeliefs.r1} onChange={(val) => updateBeliefs('r1', val)} />
        <OpenField label="Limiting Belief #2" placeholder="Another belief that holds you back professionally..." value={limitingBeliefs.b2} onChange={(val) => updateBeliefs('b2', val)} />
        <OpenField label="Reframe of Belief #2" placeholder="Turn it into a growth-oriented truth..." value={limitingBeliefs.r2} onChange={(val) => updateBeliefs('r2', val)} />
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>Ownership Commitment</div>
        <OpenField label="What is ONE situation from last week where you operated at a lower ownership level than you're capable of? What would Level 5 ownership have looked like?" placeholder="Describe the situation and how you would handle it differently now..." value={ownership} rows={4} onChange={updateOwnership} />
      </div>
    </div>
  );
}
