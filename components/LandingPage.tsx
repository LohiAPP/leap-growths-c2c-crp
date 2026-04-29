'use client';

import React, { useState, useEffect } from 'react';
import Logo from '@/components/Logo';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  const [imgLoaded, setImgLoaded] = useState<boolean>(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setImgLoaded(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {!imgLoaded && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: '#0F4C81',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          gap: '1.5rem'
        }}>
          <Logo size={80} />
          <div className="spinner" style={{
            width: '40px',
            height: '40px',
            border: '4px solid rgba(255,255,255,0.1)',
            borderTop: '4px solid var(--teal)',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      )}

      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0F4C81 0%, #072a48 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          color: '#fff',
          fontFamily: 'inherit',
          opacity: imgLoaded ? 1 : 0,
          transition: 'opacity 0.4s ease-in-out'
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '4rem',
            alignItems: 'center',
          }}
        >
          {/* Left Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <Logo size={56} />

            <div style={{ marginTop: '1rem' }}>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 800,
                  color: 'var(--gold-lt)',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  background: 'rgba(240, 192, 64, 0.1)',
                  padding: '6px 16px',
                  borderRadius: '20px',
                  border: '1px solid rgba(240, 192, 64, 0.2)',
                }}
              >
                C2C-CRP Self-Analysis
              </span>

              <h1
                style={{
                  fontSize: 'clamp(2rem, 5vw, 3.2rem)',
                  fontWeight: 800,
                  lineHeight: 1.1,
                  marginTop: '1.5rem',
                  color: '#ffffff',
                  letterSpacing: '-1px',
                }}
              >
                Master Your <span style={{ color: 'var(--teal)' }}>Growth</span>,<br />
                Define Your Future.
              </h1>

              <p
                style={{
                  color: '#b0cdd4',
                  fontSize: '16px',
                  lineHeight: '1.6',
                  marginTop: '1.5rem',
                  maxWidth: '520px',
                }}
              >
                True acceleration begins with radical honesty. Evaluate your capacity across four foundational pillars of modern leadership.
              </p>
            </div>

            {/* Pillars List */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                maxWidth: '500px',
              }}
            >
              {[
                { title: 'Identity Shift', color: 'var(--w1)' },
                { title: 'Communication', color: 'var(--w2)' },
                { title: 'Emotional Intel', color: 'var(--w3)' },
                { title: 'Discipline & Exec', color: 'var(--w4)' },
              ].map((p, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'rgba(255,255,255,0.04)',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: p.color,
                    }}
                  />
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#e2e8f0' }}>{p.title}</span>
                </div>
              ))}
            </div>

            {/* Founder Quote */}
            <div
              style={{
                background: 'rgba(0,0,0,0.2)',
                padding: '1.5rem',
                borderRadius: '16px',
                borderLeft: '4px solid var(--gold)',
                maxWidth: '520px',
              }}
            >
              <p style={{ fontStyle: 'italic', fontSize: '14px', lineHeight: '1.6', color: '#cbd5e1' }}>
                "Your success is proportional to your honesty. Use this evaluation tool to map out a clear, distinct course of action."
              </p>
              <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#fff' }}>Nikhil</span>
                <span style={{ fontSize: '11px', color: 'var(--gold-lt)', fontWeight: 600 }}> Founder, Leap Growths</span>
              </div>
            </div>

            <button
              onClick={onStart}
              className="btn-primary"
              style={{
                alignSelf: 'flex-start',
                padding: '16px 40px',
                fontSize: '16px',
                fontWeight: 700,
                color: '#fff',
                background: 'linear-gradient(135deg, var(--teal) 0%, #0F4C81 100%)',
                border: 'none',
                borderRadius: '30px',
                cursor: 'pointer',
                boxShadow: '0 8px 24px rgba(44, 177, 188, 0.3)',
                textTransform: 'uppercase',
                letterSpacing: '1px',
              }}
            >
              Start Assessment &rarr;
            </button>
          </div>

          {/* Right Content - Founder Image */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle, rgba(44, 177, 188, 0.15) 0%, transparent 70%)',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 0,
              }}
            />

            <img
              src="/api/nikhil"
              alt="Nikhil - Founder"
              onLoad={() => setImgLoaded(true)}
              onError={(e) => {
                setImgLoaded(true);
                e.currentTarget.style.display = 'none';
                const parent = e.currentTarget.parentElement;
                if (parent) {
                  const fallback = document.createElement('div');
                  fallback.style.width = '300px';
                  fallback.style.height = '400px';
                  fallback.style.borderRadius = '24px';
                  fallback.style.border = '2px dashed rgba(255,255,255,0.2)';
                  fallback.style.display = 'flex';
                  fallback.style.alignItems = 'center';
                  fallback.style.justifyContent = 'center';
                  fallback.style.flexDirection = 'column';
                  fallback.style.gap = '12px';
                  fallback.style.color = '#94a3b8';
                  fallback.style.fontSize = '13px';
                  fallback.style.textAlign = 'center';
                  fallback.style.padding = '2rem';
                  fallback.innerHTML = `
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                    <span>Drop <strong>nikhil.png</strong> here inside your /public folder</span>
                  `;
                  parent.appendChild(fallback);
                }
              }}
              style={{
                maxHeight: '600px',
                objectFit: 'contain',
                position: 'relative',
                zIndex: 1,
                filter: 'drop-shadow(0px 10px 30px rgba(0,0,0,0.4))',
              }}
            />

            {/* Floating Badge to mask cutoff */}
            <div
              style={{
                position: 'absolute',
                bottom: '0px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'rgba(15, 23, 42, 0.9)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '16px',
                padding: '18px 32px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
                zIndex: 10,
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)',
                textAlign: 'center',
                width: '85%',
              }}
            >
              <span
                style={{
                  fontSize: '18px',
                  fontWeight: 800,
                  color: '#ffffff',
                  letterSpacing: '0.5px',
                }}
              >
                Nikhil
              </span>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  color: 'var(--gold-lt)',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                }}
              >
                Founder &amp; Visionary
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
