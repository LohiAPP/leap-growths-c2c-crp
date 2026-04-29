'use client';

import React from 'react';
import RatingScale from '../inputs/RatingScale';
import MCQGroup from '../inputs/MCQGroup';
import OpenField from '../inputs/OpenField';

interface Week2Props {
  ratings: Record<string, number>;
  prep: { point: string; reason: string; example: string; closing: string; };
  fearProgress: string;
  comfortZone: string;
  starAnswer: string;
  updateRating: (key: string, val: number) => void;
  updatePrep: (key: 'point' | 'reason' | 'example' | 'closing', val: string) => void;
  updateFearProgress: (val: string) => void;
  updateComfortZone: (val: string) => void;
  updateStarAnswer: (val: string) => void;
}

export default function Week2({
  ratings,
  prep,
  fearProgress,
  comfortZone,
  starAnswer,
  updateRating,
  updatePrep,
  updateFearProgress,
  updateComfortZone,
  updateStarAnswer,
}: Week2Props) {
  const ratingItems = [
    { key: "w2_prep", label: "PREP Communication", sub: "I use a structured approach when expressing ideas" },
    { key: "w2_body", label: "Body Language", sub: "I consciously manage my posture, eye contact, and gestures" },
    { key: "w2_fear", label: "Speaking Confidence", sub: "I push through speaking discomfort rather than avoiding it" },
    { key: "w2_gd", label: "GD Participation", sub: "I can contribute meaningfully in a group discussion" },
    { key: "w2_interview", label: "Interview Readiness", sub: "I can structure and deliver strong interview answers" },
  ];

  return (
    <div className="section active" style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <div className="sec-header" style={{ background: 'var(--w2)', borderRadius: '16px', padding: '1.5rem 1.8rem', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden', color: '#fff' }}>
        <div className="week-tag" style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)' }}>Week 2 — Module 02</div>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '4px 0' }}>Communication &amp; Confidence Reflection</h2>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.82)', fontStyle: 'italic' }}>How has your ability to communicate and lead with presence evolved?</p>
        <span className="outcome-badge" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)', padding: '5px 14px', borderRadius: '20px', fontSize: '12px', color: '#fff', marginTop: '10px' }}>Outcome: You communicate with impact and confidence</span>
      </div>

      <div className="card mod-accent" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderLeft: '4px solid var(--w2)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <span className="mod-tag" style={{ display: 'inline-block', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 800, background: 'var(--w2-bg)', color: 'var(--w2)', marginBottom: '10px' }}>Communication</span>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>Communication Skills Self-Rating</div>
        <div className="card-sub" style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>1 = Still struggling, 10 = Doing this naturally</div>
        
        {ratingItems.map((item) => (
          <RatingScale
            key={item.key}
            name={item.key}
            label={item.label}
            subLabel={item.sub}
            value={ratings[item.key]}
            color="var(--w2)"
            onChange={(val) => updateRating(item.key, val)}
          />
        ))}
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>PREP Model Practice Log</div>
        <div className="card-sub" style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>Describe a real situation this week where you used (or could have used) the PREP structure</div>
        <OpenField label="P — What was your Point / recommendation?" placeholder="I said / I would have said..." value={prep.point} onChange={(val) => updatePrep('point', val)} />
        <OpenField label="R — What Reason(s) did you give?" placeholder="My reasoning was..." value={prep.reason} onChange={(val) => updatePrep('reason', val)} />
        <OpenField label="E — What Example or evidence did you use?" placeholder="I referenced / could have referenced..." value={prep.example} onChange={(val) => updatePrep('example', val)} />
        <OpenField label="P — How did you re-state the Point at the end?" placeholder="My closing statement was..." value={prep.closing} onChange={(val) => updatePrep('closing', val)} />
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>Speaking Fear Progress</div>
        
        <MCQGroup
          label="After this week, how would you describe your relationship with speaking fear?"
          name="fearProgress"
          value={fearProgress}
          onChange={updateFearProgress}
          options={[
            { value: 'a', label: 'Still very strong — I avoid speaking situations' },
            { value: 'b', label: 'Present but I\'m starting to push through it' },
            { value: 'c', label: 'Noticeably reduced after the exercises this week' },
            { value: 'd', label: 'Mostly gone — I see it as excitement now' },
          ]}
        />

        <OpenField label="Describe a moment this week when you pushed through your communication comfort zone. What happened?" placeholder="Even a small moment counts — speaking up in class, calling a stranger, etc." value={comfortZone} rows={3} onChange={updateComfortZone} />
        <OpenField label='Write your STAR+ answer for this question: "Tell me about a time you faced a challenge and overcame it."' placeholder="S (Situation): ...&#10;T (Task): ...&#10;A (Action): ...&#10;R (Result): ...&#10;+ (What I learned): ..." value={starAnswer} rows={5} onChange={updateStarAnswer} />
      </div>
    </div>
  );
}
