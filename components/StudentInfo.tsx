'use client';

import React from 'react';
import { StudentInfoState } from '@/types';

interface StudentInfoProps {
  values: StudentInfoState;
  onChange: (key: keyof StudentInfoState, val: string) => void;
}

export default function StudentInfo({ values, onChange }: StudentInfoProps) {
  return (
    <div className="student-info" style={{ background: 'var(--white)', borderBottom: '3px solid var(--teal)', padding: '1.5rem 2rem' }}>
      <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--teal)', textTransform: 'uppercase', letterSpacing: '1px' }}>
        Your Information
      </div>
      
      <div className="info-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginTop: '12px' }}>
        <div className="info-group">
          <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '4px' }}>Full Name</label>
          <input
            type="text"
            placeholder="Your name"
            value={values.fullName || ''}
            onChange={(e) => onChange('fullName', e.target.value)}
            style={{ width: '100%', padding: '9px 12px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '14px', color: 'var(--text)', background: 'var(--bg)', transition: 'border-color 0.2s' }}
          />
        </div>
        
        <div className="info-group">
          <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '4px' }}>College / Institution</label>
          <input
            type="text"
            placeholder="College name"
            value={values.college || ''}
            onChange={(e) => onChange('college', e.target.value)}
            style={{ width: '100%', padding: '9px 12px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '14px', color: 'var(--text)', background: 'var(--bg)', transition: 'border-color 0.2s' }}
          />
        </div>
        
        <div className="info-group">
          <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '4px' }}>Branch / Department</label>
          <input
            type="text"
            placeholder="E.g. Computer Science"
            value={values.branch || ''}
            onChange={(e) => onChange('branch', e.target.value)}
            style={{ width: '100%', padding: '9px 12px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '14px', color: 'var(--text)', background: 'var(--bg)', transition: 'border-color 0.2s' }}
          />
        </div>
        
        <div className="info-group">
          <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '4px' }}>Year of Study</label>
          <select
            value={values.yearOfStudy || ''}
            onChange={(e) => onChange('yearOfStudy', e.target.value)}
            style={{ width: '100%', padding: '9px 12px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '14px', color: 'var(--text)', background: 'var(--bg)', transition: 'border-color 0.2s' }}
          >
            <option value="">Select year</option>
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>Final Year</option>
            <option>Postgraduate</option>
          </select>
        </div>
        
        <div className="info-group">
          <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '4px' }}>Phone Number</label>
          <input
            type="tel"
            placeholder="+91 XXXXX XXXXX"
            value={values.phoneNumber || ''}
            onChange={(e) => onChange('phoneNumber', e.target.value)}
            style={{ width: '100%', padding: '9px 12px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '14px', color: 'var(--text)', background: 'var(--bg)', transition: 'border-color 0.2s' }}
          />
        </div>
        
        <div className="info-group">
          <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '4px' }}>Email Address</label>
          <input
            type="email"
            placeholder="your@email.com"
            value={values.emailAddress || ''}
            onChange={(e) => onChange('emailAddress', e.target.value)}
            style={{ width: '100%', padding: '9px 12px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '14px', color: 'var(--text)', background: 'var(--bg)', transition: 'border-color 0.2s' }}
          />
        </div>
      </div>
    </div>
  );
}
