'use client';

import React from 'react';
import RatingScale from '../inputs/RatingScale';
import MCQGroup from '../inputs/MCQGroup';
import OpenField from '../inputs/OpenField';

interface Week3Props {
  ratings: Record<string, number>;
  stressTool: string;
  stressScenario: string;
  nvc: { observation: string; feeling: string; need: string; request: string; };
  discPrimary: string;
  discChallenge: string;
  updateRating: (key: string, val: number) => void;
  updateStressTool: (val: string) => void;
  updateStressScenario: (val: string) => void;
  updateNVC: (key: 'observation' | 'feeling' | 'need' | 'request', val: string) => void;
  updateDiscPrimary: (val: string) => void;
  updateDiscChallenge: (val: string) => void;
}

export default function Week3({
  ratings,
  stressTool,
  stressScenario,
  nvc,
  discPrimary,
  discChallenge,
  updateRating,
  updateStressTool,
  updateStressScenario,
  updateNVC,
  updateDiscPrimary,
  updateDiscChallenge,
}: Week3Props) {
  const ratingItems = [
    { key: "w3_aware", label: "Emotional Awareness", sub: "I recognise my emotional triggers before they control me" },
    { key: "w3_regulate", label: "Self-Regulation", sub: "I pause and choose my response rather than reacting" },
    { key: "w3_stress", label: "Stress Management", sub: "I use specific tools to manage pressure effectively" },
    { key: "w3_feedback", label: "Feedback Reception", sub: "I receive critical feedback gracefully and act on it" },
    { key: "w3_empathy", label: "Empathy", sub: "I accurately read others' emotional states at work" },
    { key: "w3_conflict", label: "Conflict Resolution", sub: "I use NVC to address tension constructively" },
  ];

  return (
    <div className="section active" style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <div className="sec-header" style={{ background: 'var(--w3)', borderRadius: '16px', padding: '1.5rem 1.8rem', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden', color: '#fff' }}>
        <div className="week-tag" style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)' }}>Week 3 — Module 03</div>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '4px 0' }}>Emotional Intelligence Reflection</h2>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.82)', fontStyle: 'italic' }}>How has your emotional awareness and self-regulation improved?</p>
        <span className="outcome-badge" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)', padding: '5px 14px', borderRadius: '20px', fontSize: '12px', color: '#fff', marginTop: '10px' }}>Outcome: You stay calm, empathetic, and professional</span>
      </div>

      <div className="card mod-accent" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderLeft: '4px solid var(--w3)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <span className="mod-tag" style={{ display: 'inline-block', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 800, background: 'var(--w3-bg)', color: 'var(--w3)', marginBottom: '10px' }}>EI Skills</span>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>Emotional Intelligence Self-Rating</div>
        <div className="card-sub" style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>1 = This is a blind spot for me, 10 = I do this consistently</div>
        
        {ratingItems.map((item) => (
          <RatingScale
            key={item.key}
            name={item.key}
            label={item.label}
            subLabel={item.sub}
            value={ratings[item.key]}
            color="var(--w3)"
            onChange={(val) => updateRating(item.key, val)}
          />
        ))}
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>Stress Mastery Check-In</div>
        <MCQGroup
          label="Which stress management tool have you actually used this week?"
          name="stressTool"
          value={stressTool}
          onChange={updateStressTool}
          options={[
            { value: 'a', label: 'Box Breathing (4-4-4-4)' },
            { value: 'b', label: 'The STOP Technique' },
            { value: 'c', label: 'Physical reset (walk, exercise, cold water)' },
            { value: 'd', label: 'Honestly none yet — I need to try' },
          ]}
        />
        <OpenField label="Describe a pressure situation this week. How did you respond vs. how you WOULD have responded before C2C-CRP?" placeholder="Before: I would have...&#10;After: I actually..." value={stressScenario} rows={4} onChange={updateStressScenario} />
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>NVC Conflict Resolution Practice</div>
        <div className="card-sub" style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>Think of a real conflict or tension from this week. Apply the NVC framework below.</div>
        <OpenField label="O — What is the factual Observation? (No judgment — just facts)" placeholder="When [specific observable event happened]..." value={nvc.observation} onChange={(val) => updateNVC('observation', val)} />
        <OpenField label="F — How did you Feel? (Name the emotion precisely)" placeholder="I felt [exact emotion] because..." value={nvc.feeling} onChange={(val) => updateNVC('feeling', val)} />
        <OpenField label="N — What did you Need in that moment?" placeholder="I needed [specific need]..." value={nvc.need} onChange={(val) => updateNVC('need', val)} />
        <OpenField label="R — What specific Request would resolve this?" placeholder="I would like [specific, actionable request]..." value={nvc.request} onChange={(val) => updateNVC('request', val)} />
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>DISC Self-Identification</div>
        <MCQGroup
          label="After learning about DISC, which profile best describes your PRIMARY style at work?"
          name="discPrimary"
          value={discPrimary}
          onChange={updateDiscPrimary}
          options={[
            { value: 'D', label: 'D — Dominant (results-first, decisive, direct)' },
            { value: 'I', label: 'I — Influential (energetic, social, optimistic)' },
            { value: 'S', label: 'S — Steady (patient, loyal, change-averse)' },
            { value: 'C', label: 'C — Conscientious (precise, analytical, evidence-driven)' },
          ]}
        />
        <OpenField label="Which DISC type do you find MOST challenging to work with? What will you do differently now?" placeholder="The type I find hardest is... because... Now I will..." value={discChallenge} rows={3} onChange={updateDiscChallenge} />
      </div>
    </div>
  );
}
