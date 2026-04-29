'use client';

import React, { useEffect, useState } from 'react';

interface Submission {
  id: string;
  created_at: string;
  data: any;
}

export default function AdminDashboard() {
  const [records, setRecords] = useState<Submission[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSubmissions() {
      try {
        const res = await fetch('/api/submissions');
        const json = await res.json();
        if (!json.success) throw new Error(json.message);
        setRecords(json.data);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch records');
      } finally {
        setLoading(false);
      }
    }
    fetchSubmissions();
  }, []);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
        <p style={{ fontSize: '16px', color: '#64748b', fontWeight: 600 }}>Loading Dashboard Data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc' }}>
        <p style={{ fontSize: '16px', color: '#ef4444', fontWeight: 600 }}>Error: {error}</p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F4C81' }}>Student Submissions</h1>
          <p style={{ color: '#64748b', marginTop: '0.5rem' }}>View clean parsed records directly from PostgreSQL</p>
        </div>

        {records.length === 0 ? (
          <div style={{ background: '#fff', padding: '3rem', borderRadius: '16px', textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <p style={{ color: '#94a3b8', fontSize: '18px' }}>No student submissions recorded yet.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {records.map((row) => {
              const student = row.data?.studentInfo || {};
              const w4Ratings = row.data?.weeklyReflections?.week4?.disciplineRatings || row.data?.w4_ratings || {};
              const isExpanded = expandedId === row.id;

              return (
                <div 
                  key={row.id} 
                  style={{ 
                    background: '#fff', 
                    border: '1px solid #e2e8f0', 
                    borderRadius: '16px', 
                    padding: '1.5rem', 
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    justifyContent: 'space-between' 
                  }}
                >
                  <div>
                    {/* Basic Info */}
                    <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem', marginBottom: '1rem' }}>
                      <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>{student.fullName || 'Anonymous'}</h3>
                      <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}><strong>Email:</strong> {student.emailAddress || 'N/A'}</p>
                      <p style={{ fontSize: '14px', color: '#64748b', marginTop: '2px' }}><strong>Phone:</strong> {student.phoneNumber || 'N/A'}</p>
                      <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '8px' }}>Submitted on {new Date(row.created_at).toLocaleString()}</p>
                    </div>

                    {/* Week 4 Ratings Preview */}
                    <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', marginBottom: '1rem' }}>
                      <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>Discipline Ratings (Week 4)</h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {Object.keys(w4Ratings).length > 0 ? (
                          Object.entries(w4Ratings).slice(0, 3).map(([key, val]: any) => (
                            <div key={key} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#334155' }}>
                              <span style={{ textTransform: 'capitalize' }}>{key.replace(/^w4_/, '').replace(/([A-Z])/g, ' $1')}</span>
                              <strong style={{ color: '#0F4C81' }}>{val}/10</strong>
                            </div>
                          ))
                        ) : (
                          <span style={{ fontSize: '12px', color: '#94a3b8', fontStyle: 'italic' }}>No rating metrics recorded.</span>
                        )}
                      </div>
                    </div>

                    {/* Collapsible Full Details */}
                    {isExpanded && (
                      <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1rem', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <strong style={{ fontSize: '12px', color: '#64748b' }}>College &amp; Study Path:</strong>
                          <div style={{ fontSize: '13px', color: '#1e293b', marginTop: '4px' }}>
                            {student.college || 'N/A'} - {student.branch || 'N/A'} ({student.yearOfStudy || 'N/A'})
                          </div>
                        </div>

                        <div>
                          <strong style={{ fontSize: '12px', color: '#64748b' }}>Biggest Fear / Holding Back:</strong>
                          <div style={{ fontSize: '13px', color: '#1e293b', marginTop: '4px', background: '#fffbeb', padding: '8px', borderRadius: '6px', border: '1px solid #fef3c7' }}>
                            {row.data?.generalOpen?.biggestFear || 'N/A'}
                          </div>
                        </div>

                        <div>
                          <strong style={{ fontSize: '12px', color: '#64748b' }}>Desired Future Habit:</strong>
                          <div style={{ fontSize: '13px', color: '#1e293b', marginTop: '4px', background: '#f0fdf4', padding: '8px', borderRadius: '6px', border: '1px solid #dcfce7' }}>
                            {row.data?.generalOpen?.desiredHabit || 'N/A'}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Expand/Collapse Button */}
                  <button 
                    onClick={() => setExpandedId(isExpanded ? null : row.id)}
                    style={{ 
                      width: '100%', 
                      marginTop: '1rem', 
                      padding: '10px', 
                      background: isExpanded ? '#e2e8f0' : '#0F4C81', 
                      color: isExpanded ? '#334155' : '#fff', 
                      border: 'none', 
                      borderRadius: '8px', 
                      fontWeight: 600, 
                      fontSize: '14px', 
                      cursor: 'pointer', 
                      transition: 'all 0.2s' 
                    }}
                  >
                    {isExpanded ? 'Collapse Details 🔼' : 'View Full Details 🔽'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
