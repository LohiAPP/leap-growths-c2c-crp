'use client';

import React from 'react';
import StarRating from '../inputs/StarRating';
import MCQGroup from '../inputs/MCQGroup';
import OpenField from '../inputs/OpenField';

interface FeedbackProps {
  fbStars: Record<string, number>;
  readiness: string;
  impact: string;
  recommend: string;
  liked: string;
  better: string;
  breakthrough: string;
  suggest: string;
  updateStar: (key: string, val: number) => void;
  updateReadiness: (val: string) => void;
  updateImpact: (val: string) => void;
  updateRecommend: (val: string) => void;
  updateLiked: (val: string) => void;
  updateBetter: (val: string) => void;
  updateBreakthrough: (val: string) => void;
  updateSuggest: (val: string) => void;
}

export default function Feedback({
  fbStars,
  readiness,
  impact,
  recommend,
  liked,
  better,
  breakthrough,
  suggest,
  updateStar,
  updateReadiness,
  updateImpact,
  updateRecommend,
  updateLiked,
  updateBetter,
  updateBreakthrough,
  updateSuggest,
}: FeedbackProps) {
  const feedbackItems = [
    { key: "overall", label: "Overall quality and value of the C2C-CRP program" },
    { key: "week1", label: "Week 1: Identity Shift content and activities" },
    { key: "week2", label: "Week 2: Communication & Confidence content and activities" },
    { key: "week3", label: "Week 3: Emotional Intelligence content and activities" },
    { key: "week4", label: "Week 4: Discipline, Growth & Execution content and activities" },
    { key: "facilitator", label: "Facilitator clarity, energy, and delivery" },
    { key: "practical", label: "Activities were practical and immediately applicable" },
    { key: "corporate_ready", label: "I feel measurably more corporate-ready after this program" },
    { key: "recommend_friend", label: "I would recommend C2C-CRP to friends and classmates" },
  ];

  return (
    <div className="section active" style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <div className="sec-header" style={{ background: 'var(--teal-dark)', borderRadius: '16px', padding: '1.5rem 1.8rem', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden', color: '#fff' }}>
        <div className="week-tag" style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)' }}>Final Section</div>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '4px 0' }}>Session Feedback &amp; Program Assessment</h2>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.82)', fontStyle: 'italic' }}>Your voice helps us improve and serve the next batch of students better.</p>
        <span className="outcome-badge" style={{ display: 'inline-block', background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)', padding: '5px 14px', borderRadius: '20px', fontSize: '12px', color: '#fff', marginTop: '10px' }}>⏱ Just 3 more minutes</span>
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>B1. Overall Program Rating</div>
        <div className="card-sub" style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>Rate each aspect from 1 star (poor) to 5 stars (excellent)</div>
        
        {feedbackItems.map((item) => (
          <StarRating
            key={item.key}
            label={item.label}
            value={fbStars[item.key] || 0}
            onChange={(val) => updateStar(item.key, val)}
          />
        ))}
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>B2. Program Need Assessment</div>

        <MCQGroup
          label="After completing C2C-CRP, how do you feel about your corporate readiness?"
          name="fb_readiness"
          value={readiness}
          onChange={updateReadiness}
          options={[
            { value: 'significantly', label: 'Significantly more ready — I can feel the shift' },
            { value: 'somewhat', label: 'Somewhat more ready — there\'s still work to do' },
            { value: 'same', label: 'About the same — I need more practice' },
            { value: 'not_sure', label: 'Not sure yet — need to test it in real situations' },
          ]}
        />

        <MCQGroup
          label="Which week had the MOST impact on you personally?"
          name="fb_impact"
          value={impact}
          onChange={updateImpact}
          options={[
            { value: 'w1', label: 'Week 1 — Identity Shift' },
            { value: 'w2', label: 'Week 2 — Communication & Confidence' },
            { value: 'w3', label: 'Week 3 — Emotional Intelligence' },
            { value: 'w4', label: 'Week 4 — Discipline, Growth & Execution' },
          ]}
        />

        <MCQGroup
          label="Would you recommend C2C-CRP to a friend or classmate?"
          name="fb_recommend"
          value={recommend}
          onChange={updateRecommend}
          options={[
            { value: 'absolutely', label: 'Absolutely — I already have' },
            { value: 'yes', label: 'Yes — I would definitely recommend it' },
            { value: 'maybe', label: 'Maybe — with some improvements' },
            { value: 'not_sure', label: 'Not sure yet' },
          ]}
        />
      </div>

      <div className="card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.2rem' }}>
        <div className="card-title" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>B3. Your Voice</div>

        <OpenField label="What did you like MOST about the C2C-CRP program?" placeholder="Be specific — which activity, concept, or session stood out?" value={liked} rows={3} onChange={updateLiked} />
        <OpenField label="What could have been better or done differently?" placeholder="Honest, constructive feedback helps the next batch..." value={better} rows={3} onChange={updateBetter} />
        <OpenField label="Write your BIGGEST personal breakthrough from this program" placeholder="The moment or insight that truly changed something for me was..." value={breakthrough} rows={3} onChange={updateBreakthrough} />
        <OpenField label="Any message or suggestion for the LEAP Growths Academy team?" placeholder="We read every response..." value={suggest} rows={3} onChange={updateSuggest} />
      </div>
    </div>
  );
}
