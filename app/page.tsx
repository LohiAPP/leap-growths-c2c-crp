'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import StudentInfo from '@/components/StudentInfo';
import TabNavigation from '@/components/TabNavigation';

import PartA from '@/components/sections/PartA';
import Week1 from '@/components/sections/Week1';
import Week2 from '@/components/sections/Week2';
import Week3 from '@/components/sections/Week3';
import Week4 from '@/components/sections/Week4';
import Feedback from '@/components/sections/Feedback';
import LandingPage from '@/components/LandingPage';

import { FormState } from '@/types';

const initialFormState: FormState = {
  studentInfo: { fullName: '', college: '', branch: '', yearOfStudy: '', phoneNumber: '', emailAddress: '' },
  generalRatings: {},
  generalMCQs: {},
  generalOpen: { biggestFear: '', desiredHabit: '', holdingBack: '' },
  w1_ratings: {},
  swot: { strengths: '', weaknesses: '', opportunities: '', threats: '' },
  limitingBeliefs: { b1: '', r1: '', b2: '', r2: '' },
  ownership: '',
  w2_ratings: {},
  prep: { point: '', reason: '', example: '', closing: '' },
  fearProgress: '',
  comfortZone: '',
  starAnswer: '',
  w3_ratings: {},
  stressTool: '',
  stressScenario: '',
  nvc: { observation: '', feeling: '', need: '', request: '' },
  discPrimary: '',
  discChallenge: '',
  w4_ratings: {},
  eisenhower: { q1: '', q2: '', q3: '', q4: '' },
  habits: Array.from({ length: 5 }, () => ({ habit: '', status: 'Not started' })),
  smartGoal: '',
  priorityAction: '',
  fb_stars: {},
  fb_readiness: '',
  fb_impact: '',
  fb_recommend: '',
  fb_liked: '',
  fb_better: '',
  fb_breakthrough: '',
  fb_suggest: ''
};

export default function Home() {
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [currentTab, setCurrentTab] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [scores, setScores] = useState<Array<{ label: string; avg: string; pct: number; color: string }>>([]);
  const [showIntro, setShowIntro] = useState<boolean>(true);

  const totalTabs = 6;

  const updateStudentInfo = (key: keyof FormState['studentInfo'], val: string) => {
    setFormData((prev: FormState) => ({ ...prev, studentInfo: { ...prev.studentInfo, [key]: val } }));
  };

  const handleNext = () => {
    if (currentTab < totalTabs - 1) {
      setCurrentTab((prev: number) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (currentTab > 0) {
      setCurrentTab((prev: number) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const calculateScores = () => {
    const categories = [
      { label: 'Identity Shift', keys: ['w1_mindset', 'w1_aware', 'w1_own', 'w1_belief'], ratings: formData.w1_ratings, color: 'var(--w1)' },
      { label: 'Communication', keys: ['w2_prep', 'w2_body', 'w2_fear', 'w2_gd', 'w2_interview'], ratings: formData.w2_ratings, color: 'var(--w2)' },
      { label: 'Emotional Intelligence', keys: ['w3_aware', 'w3_regulate', 'w3_stress', 'w3_feedback', 'w3_empathy', 'w3_conflict'], ratings: formData.w3_ratings, color: 'var(--w3)' },
      { label: 'Discipline & Execution', keys: ['w4_time', 'w4_habits', 'w4_goals', 'w4_road', 'w4_atomic'], ratings: formData.w4_ratings, color: 'var(--w4)' },
      { label: 'Overall Readiness', keys: ['g_comm', 'g_conf', 'g_body', 'g_stress', 'g_feedback', 'g_time', 'g_team', 'g_aware', 'g_disc', 'g_career'], ratings: formData.generalRatings, color: 'var(--teal)' },
    ];

    const computed = categories.map(cat => {
      const vals = cat.keys.map(k => cat.ratings[k] || 0).filter(v => v > 0);
      const avg = vals.length ? (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1) : '—';
      const pct = vals.length ? Math.round((parseFloat(avg) / 10) * 100) : 0;
      return { label: cat.label, avg, pct, color: cat.color };
    });

    setScores(computed);
  };

  const submitForm = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Submission request failed.');

      calculateScores();
      setIsSubmitted(true);
    } catch (err) {
      alert('Error recording form answers. Verify connection properties.');
    } finally {
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isSubmitted) {
    return (
      <div className="success-screen" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
        <div className="check" style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'var(--w4-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', margin: '0 auto 1rem', border: '3px solid var(--w4)' }}>✓</div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--teal-dark)' }}>You did it.</h2>
        <p style={{ color: 'var(--muted)', marginTop: '8px' }}>Your self-analysis and feedback have been recorded.<br />This is the beginning of your transformation — not the end.</p>

        <div className="score-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', margin: '1.5rem 0' }}>
          {scores.map((s: any, i: number) => (
            <div key={i} className="score-card" style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: '12px', padding: '1rem' }}>
              <div className="s-num" style={{ fontSize: '1.8rem', fontWeight: 800, color: s.color }}>{s.avg}<span style={{ fontSize: '14px', color: 'var(--muted)' }}>/10</span></div>
              <div className="s-label" style={{ fontSize: '11px', color: 'var(--muted)', fontWeight: 600 }}>{s.label}</div>
              <div className="s-bar" style={{ height: '4px', borderRadius: '2px', marginTop: '8px', background: s.color, width: `${s.pct}%` }}></div>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--gold-bg)', border: '1.5px solid var(--gold)', borderRadius: '12px', padding: '1.2rem 1.5rem', margin: '1rem 0', textAlign: 'left' }}>
          <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--gold)', marginBottom: '6px' }}>WHAT HAPPENS NEXT</div>
          <div style={{ fontSize: '13px', color: 'var(--text)', lineHeight: '1.8' }}>
            📞 LEAP team will reach out within 24 hours<br />
            📋 Your 90-Day Roadmap starts TODAY<br />
            🎯 Keep your 5 core habits going — track the streak<br />
            🤝 Stay connected with your accountability partner
          </div>
        </div>
        <p style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '1rem' }}>Questions? Contact us: <strong style={{ color: 'var(--teal)' }}>+91 9703318999</strong></p>
      </div>
    );
  }

  if (showIntro) {
    return <LandingPage onStart={() => setShowIntro(false)} />;
  }

  return (
    <div>
      <Header currentTab={currentTab} totalTabs={totalTabs} />
      <StudentInfo values={formData.studentInfo} onChange={updateStudentInfo} />
      <TabNavigation currentTab={currentTab} onSelectTab={(idx: number) => { setCurrentTab(idx); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />

      {currentTab === 0 && (
        <PartA
          ratings={formData.generalRatings}
          mcqs={formData.generalMCQs}
          openRef={formData.generalOpen}
          updateRating={(k: string, v: number) => setFormData((p: FormState) => ({ ...p, generalRatings: { ...p.generalRatings, [k]: v } }))}
          updateMCQ={(k: string, v: string) => setFormData((p: FormState) => ({ ...p, generalMCQs: { ...p.generalMCQs, [k]: v } }))}
          updateOpen={(k: string, v: string) => setFormData((p: FormState) => ({ ...p, generalOpen: { ...p.generalOpen, [k]: v } }))}
        />
      )}

      {currentTab === 1 && (
        <Week1
          ratings={formData.w1_ratings}
          swot={formData.swot}
          limitingBeliefs={formData.limitingBeliefs}
          ownership={formData.ownership}
          updateRating={(k: string, v: number) => setFormData((p: FormState) => ({ ...p, w1_ratings: { ...p.w1_ratings, [k]: v } }))}
          updateSWOT={(k: any, v: string) => setFormData((p: FormState) => ({ ...p, swot: { ...p.swot, [k]: v } }))}
          updateBeliefs={(k: any, v: string) => setFormData((p: FormState) => ({ ...p, limitingBeliefs: { ...p.limitingBeliefs, [k]: v } }))}
          updateOwnership={(v: string) => setFormData((p: FormState) => ({ ...p, ownership: v }))}
        />
      )}

      {currentTab === 2 && (
        <Week2
          ratings={formData.w2_ratings}
          prep={formData.prep}
          fearProgress={formData.fearProgress}
          comfortZone={formData.comfortZone}
          starAnswer={formData.starAnswer}
          updateRating={(k: string, v: number) => setFormData((p: FormState) => ({ ...p, w2_ratings: { ...p.w2_ratings, [k]: v } }))}
          updatePrep={(k: any, v: string) => setFormData((p: FormState) => ({ ...p, prep: { ...p.prep, [k]: v } }))}
          updateFearProgress={(v: string) => setFormData((p: FormState) => ({ ...p, fearProgress: v }))}
          updateComfortZone={(v: string) => setFormData((p: FormState) => ({ ...p, comfortZone: v }))}
          updateStarAnswer={(v: string) => setFormData((p: FormState) => ({ ...p, starAnswer: v }))}
        />
      )}

      {currentTab === 3 && (
        <Week3
          ratings={formData.w3_ratings}
          stressTool={formData.stressTool}
          stressScenario={formData.stressScenario}
          nvc={formData.nvc}
          discPrimary={formData.discPrimary}
          discChallenge={formData.discChallenge}
          updateRating={(k: string, v: number) => setFormData((p: FormState) => ({ ...p, w3_ratings: { ...p.w3_ratings, [k]: v } }))}
          updateStressTool={(v: string) => setFormData((p: FormState) => ({ ...p, stressTool: v }))}
          updateStressScenario={(v: string) => setFormData((p: FormState) => ({ ...p, stressScenario: v }))}
          updateNVC={(k: any, v: string) => setFormData((p: FormState) => ({ ...p, nvc: { ...p.nvc, [k]: v } }))}
          updateDiscPrimary={(v: string) => setFormData((p: FormState) => ({ ...p, discPrimary: v }))}
          updateDiscChallenge={(v: string) => setFormData((p: FormState) => ({ ...p, discChallenge: v }))}
        />
      )}

      {currentTab === 4 && (
        <Week4
          ratings={formData.w4_ratings}
          eisenhower={formData.eisenhower}
          habits={formData.habits}
          smartGoal={formData.smartGoal}
          priorityAction={formData.priorityAction}
          updateRating={(k: string, v: number) => setFormData((p: FormState) => ({ ...p, w4_ratings: { ...p.w4_ratings, [k]: v } }))}
          updateEisenhower={(k: any, v: string) => setFormData((p: FormState) => ({ ...p, eisenhower: { ...p.eisenhower, [k]: v } }))}
          updateHabit={(idx: number, k: any, v: string) => setFormData((p: FormState) => {
            const hCopy = [...p.habits];
            hCopy[idx] = { ...hCopy[idx], [k]: v };
            return { ...p, habits: hCopy };
          })}
          updateSmartGoal={(v: string) => setFormData((p: FormState) => ({ ...p, smartGoal: v }))}
          updatePriorityAction={(v: string) => setFormData((p: FormState) => ({ ...p, priorityAction: v }))}
        />
      )}

      {currentTab === 5 && (
        <Feedback
          fbStars={formData.fb_stars}
          readiness={formData.fb_readiness}
          impact={formData.fb_impact}
          recommend={formData.fb_recommend}
          liked={formData.fb_liked}
          better={formData.fb_better}
          breakthrough={formData.fb_breakthrough}
          suggest={formData.fb_suggest}
          updateStar={(k: string, v: number) => setFormData((p: FormState) => ({ ...p, fb_stars: { ...p.fb_stars, [k]: v } }))}
          updateReadiness={(v: string) => setFormData((p: FormState) => ({ ...p, fb_readiness: v }))}
          updateImpact={(v: string) => setFormData((p: FormState) => ({ ...p, fb_impact: v }))}
          updateRecommend={(v: string) => setFormData((p: FormState) => ({ ...p, fb_recommend: v }))}
          updateLiked={(v: string) => setFormData((p: FormState) => ({ ...p, fb_liked: v }))}
          updateBetter={(v: string) => setFormData((p: FormState) => ({ ...p, fb_better: v }))}
          updateBreakthrough={(v: string) => setFormData((p: FormState) => ({ ...p, fb_breakthrough: v }))}
          updateSuggest={(v: string) => setFormData((p: FormState) => ({ ...p, fb_suggest: v }))}
        />
      )}

      <div className="nav-btns" style={{ display: 'flex', justifyContent: 'space-between', padding: '1.5rem 2rem', borderTop: '1px solid var(--border)' }}>
        <button
          className="btn btn-secondary"
          onClick={handleBack}
          disabled={currentTab === 0}
          style={{ padding: '11px 28px', border: '1.5px solid var(--border)', borderRadius: '8px', cursor: currentTab === 0 ? 'not-allowed' : 'pointer', background: 'transparent', color: 'var(--muted)' }}
        >
          ← Back
        </button>

        {currentTab < totalTabs - 1 ? (
          <button
            className="btn btn-primary"
            onClick={handleNext}
            style={{ padding: '11px 28px', borderRadius: '8px', cursor: 'pointer', background: 'var(--teal)', color: '#fff', border: 'none' }}
          >
            Next →
          </button>
        ) : (
          <button
            className="btn btn-gold"
            onClick={submitForm}
            disabled={isSubmitting}
            style={{ padding: '11px 28px', borderRadius: '8px', cursor: isSubmitting ? 'not-allowed' : 'pointer', background: 'var(--gold)', color: 'var(--teal-dark)', border: 'none', fontWeight: 700 }}
          >
            {isSubmitting ? 'Submitting...' : 'Submit My Responses ✓'}
          </button>
        )}
      </div>
    </div>
  );
}
