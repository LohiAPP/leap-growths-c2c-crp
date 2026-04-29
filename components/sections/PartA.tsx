'use client';

import React from 'react';
import RatingScale from '../inputs/RatingScale';
import MCQGroup from '../inputs/MCQGroup';
import OpenField from '../inputs/OpenField';

interface PartAProps {
  ratings: Record<string, number>;
  mcqs: Record<string, string>;
  openRef: { biggestFear: string; desiredHabit: string; holdingBack: string; };
  updateRating: (key: string, val: number) => void;
  updateMCQ: (key: string, val: string) => void;
  updateOpen: (key: string, val: string) => void;
}

export default function PartA({
  ratings,
  mcqs,
  openRef,
  updateRating,
  updateMCQ,
  updateOpen,
}: PartAProps) {
  const ratingItems = [
    { key: "g_comm", label: "Communication", sub: "I can express ideas clearly when I speak" },
    { key: "g_conf", label: "Confidence", sub: "I feel comfortable in new professional situations" },
    { key: "g_body", label: "Body Language", sub: "I project a professional and positive presence" },
    { key: "g_stress", label: "Handling Pressure", sub: "I stay calm and clear-headed when things go wrong" },
    { key: "g_feedback", label: "Feedback Acceptance", sub: "I take criticism positively and use it to grow" },
    { key: "g_time", label: "Time Management", sub: "I consistently meet deadlines without reminders" },
    { key: "g_team", label: "Teamwork", sub: "I contribute positively and handle team conflict well" },
    { key: "g_aware", label: "Self-Awareness", sub: "I clearly know my strengths and blind spots" },
    { key: "g_disc", label: "Discipline", sub: "I maintain consistent daily professional habits" },
    { key: "g_career", label: "Career Clarity", sub: "I know exactly what role and career I am pursuing" },
  ];

  return (
    <div className="section active" style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <div className="sec-header" style={{ background: 'var(--teal)', borderRadius: '16px', padding: '1.5rem 1.8rem', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden', color: '#fff' }}>
        <div className="week-tag" style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)' }}>Part A — Before the Program</div>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '4px 0' }}>Where Do You Stand Today?</h2>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.82)', fontStyle: 'italic' }}>Rate yourself honestly on a scale of 1–10. There are no right or wrong answers.</p>
        <span className="outcome-badge" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)', padding: '5px 14px', borderRadius: '20px', fontSize: '12px', color: '#fff', marginTop: '10px' }}>⏱ Takes about 5 minutes</span>
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>A1. Core Competency Ratings</div>
        <div className="card-sub" style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>Rate from 1 (very low) to 10 (excellent) for each area</div>
        
        {ratingItems.map((item) => (
          <RatingScale
            key={item.key}
            name={item.key}
            label={item.label}
            subLabel={item.sub}
            value={ratings[item.key]}
            onChange={(val) => updateRating(item.key, val)}
          />
        ))}
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>A2. Professional Readiness — Multiple Choice</div>
        <div className="card-sub" style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>Select the option that BEST describes you right now</div>

        <MCQGroup
          label='1. When asked "Tell me about yourself" in an interview, I…'
          name="q1"
          value={mcqs.q1}
          onChange={(val) => updateMCQ('q1', val)}
          options={[
            { value: 'a', label: 'Freeze and give a vague, rambling answer' },
            { value: 'b', label: 'Give a memorised script that sounds robotic' },
            { value: 'c', label: 'Speak confidently with a clear structure' },
            { value: 'd', label: 'Have never really thought about this seriously' },
          ]}
        />

        <MCQGroup
          label='2. When I receive negative feedback from a senior, I…'
          name="q2"
          value={mcqs.q2}
          onChange={(val) => updateMCQ('q2', val)}
          options={[
            { value: 'a', label: 'Get defensive and justify myself immediately' },
            { value: 'b', label: 'Stay quiet but feel hurt or angry inside' },
            { value: 'c', label: 'Listen, reflect and ask how to improve' },
            { value: 'd', label: 'Avoid people who give me honest feedback' },
          ]}
        />

        <MCQGroup
          label='3. If I miss a deadline, my first instinct is to…'
          name="q3"
          value={mcqs.q3}
          onChange={(val) => updateMCQ('q3', val)}
          options={[
            { value: 'a', label: 'Hide it and hope nobody notices' },
            { value: 'b', label: 'Blame the circumstances or other people' },
            { value: 'c', label: 'Communicate proactively and offer a solution' },
            { value: 'd', label: 'Panic and completely shut down' },
          ]}
        />

        <MCQGroup
          label='4. My clarity on my career goal for the next 2 years is…'
          name="q4"
          value={mcqs.q4}
          onChange={(val) => updateMCQ('q4', val)}
          options={[
            { value: 'a', label: 'I have absolutely no idea' },
            { value: 'b', label: 'Vague idea, no real plan or timeline' },
            { value: 'c', label: 'A goal with a rough plan' },
            { value: 'd', label: 'Clear vision, skills roadmap, and timeline' },
          ]}
        />
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>A3. Open Reflection</div>
        <div className="card-sub" style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>Write honestly — this is for your own clarity</div>

        <OpenField
          label="What is your single biggest fear about starting your corporate career?"
          placeholder="Be specific and honest..."
          value={openRef.biggestFear}
          onChange={(val) => updateOpen('biggestFear', val)}
        />

        <OpenField
          label="What ONE professional habit do you wish you already had right now?"
          placeholder="Think of what would make the biggest difference..."
          value={openRef.desiredHabit}
          onChange={(val) => updateOpen('desiredHabit', val)}
        />

        <OpenField
          label="What is holding you back from building your professional skills TODAY?"
          placeholder="Time? Motivation? Not knowing where to start?..."
          value={openRef.holdingBack}
          onChange={(val) => updateOpen('holdingBack', val)}
        />
      </div>
    </div>
  );
}
