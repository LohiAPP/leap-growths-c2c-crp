'use client';

import React, { useEffect, useState } from 'react';
import Logo from '@/components/Logo';

interface Submission {
  id: string;
  created_at: string;
  data: any;
}

// Helper Functions
const calculateCompletion = (data: any) => {
  const sections = ['studentInfo', 'partA', 'week1', 'week2', 'week3', 'week4', 'feedback'];
  let filled = 0;
  const d = data || {};

  const studentInfo = d.studentInfo;
  if (studentInfo && Object.values(studentInfo).some(v => v !== '')) filled++;

  const partA = d.partA || d;
  const partAKeys = ['competencies', 'generalRatings', 'readinessMCQ', 'generalMCQs', 'openReflections', 'generalOpen'];
  if (partAKeys.some(k => partA[k] && Object.keys(partA[k]).length > 0)) filled++;

  const wr = d.weeklyReflections || {};
  const week1 = wr.week1 || d;
  const w1Keys = ['w1_ratings', 'swot', 'limitingBeliefs', 'ownership'];
  if (w1Keys.some(k => week1[k] && Object.keys(week1[k]).length > 0) || week1.ownership) filled++;

  const week2 = wr.week2 || d;
  const w2Keys = ['w2_ratings', 'prep', 'fearProgress', 'comfortZone', 'starAnswer'];
  if (w2Keys.some(k => week2[k] && Object.keys(week2[k]).length > 0) || week2.fearProgress || week2.comfortZone || week2.starAnswer) filled++;

  const week3 = wr.week3 || d;
  const w3Keys = ['w3_ratings', 'nvc', 'stressTool', 'stressScenario', 'discPrimary', 'discChallenge'];
  if (w3Keys.some(k => week3[k] && Object.keys(week3[k]).length > 0) || week3.stressTool || week3.stressScenario) filled++;

  const week4 = wr.week4 || d;
  const w4Keys = ['w4_ratings', 'eisenhower', 'habits', 'smartGoal', 'priorityAction', 'futureLetter'];
  if (w4Keys.some(k => week4[k] && Object.keys(week4[k]).length > 0) || week4.smartGoal || week4.priorityAction) filled++;

  const feedback = d.feedback || d;
  const fbKeys = ['fb_stars', 'fb_readiness', 'fb_impact', 'fb_recommend', 'fb_liked', 'fb_better', 'fb_breakthrough', 'fb_suggest'];
  if (fbKeys.some(k => feedback[k] && Object.keys(feedback[k]).length > 0) || feedback.fb_readiness || feedback.fb_impact) filled++;

  return Math.round((filled / sections.length) * 100);
};

const getMissingSections = (data: any) => {
  const missing: string[] = [];
  const d = data || {};

  if (!d.studentInfo || !Object.values(d.studentInfo).some(v => v !== '')) missing.push('Student Info');

  const partA = d.partA || d;
  const partAKeys = ['competencies', 'generalRatings', 'readinessMCQ', 'generalMCQs', 'openReflections', 'generalOpen'];
  if (!partAKeys.some(k => partA[k] && Object.keys(partA[k]).length > 0)) missing.push('Part A');

  const wr = d.weeklyReflections || {};
  const week1 = wr.week1 || d;
  const w1Keys = ['w1_ratings', 'swot', 'limitingBeliefs', 'ownership'];
  if (!w1Keys.some(k => week1[k] && Object.keys(week1[k]).length > 0) && !week1.ownership) missing.push('Week 1');

  const week2 = wr.week2 || d;
  const w2Keys = ['w2_ratings', 'prep', 'fearProgress', 'comfortZone', 'starAnswer'];
  if (!w2Keys.some(k => week2[k] && Object.keys(week2[k]).length > 0) && !week2.fearProgress && !week2.comfortZone && !week2.starAnswer) missing.push('Week 2');

  const week3 = wr.week3 || d;
  const w3Keys = ['w3_ratings', 'nvc', 'stressTool', 'stressScenario', 'discPrimary', 'discChallenge'];
  if (!w3Keys.some(k => week3[k] && Object.keys(week3[k]).length > 0) && !week3.stressTool && !week3.stressScenario) missing.push('Week 3');

  const week4 = wr.week4 || d;
  const w4Keys = ['w4_ratings', 'eisenhower', 'habits', 'smartGoal', 'priorityAction', 'futureLetter'];
  if (!w4Keys.some(k => week4[k] && Object.keys(week4[k]).length > 0) && !week4.smartGoal && !week4.priorityAction) missing.push('Week 4');

  const feedback = d.feedback || d;
  const fbKeys = ['fb_stars', 'fb_readiness', 'fb_impact', 'fb_recommend', 'fb_liked', 'fb_better', 'fb_breakthrough', 'fb_suggest'];
  if (!fbKeys.some(k => feedback[k] && Object.keys(feedback[k]).length > 0) && !feedback.fb_readiness && !feedback.fb_impact) missing.push('Feedback');

  return missing;
};

const calculateScore = (data: any) => {
  const ratings: number[] = [];
  const d = data || {};

  const extractNumbers = (obj: any) => {
    if (!obj || typeof obj !== 'object') return;
    Object.values(obj).forEach(val => {
      if (typeof val === 'number') {
        ratings.push(val);
      } else if (typeof val === 'string' && !isNaN(Number(val)) && val.trim() !== '') {
        ratings.push(Number(val));
      }
    });
  };

  const partA = d.partA || d;
  extractNumbers(partA.competencies || partA.generalRatings);

  const wr = d.weeklyReflections || {};
  extractNumbers(wr.week1?.w1_ratings || d.w1_ratings);
  extractNumbers(wr.week2?.w2_ratings || d.w2_ratings);
  extractNumbers(wr.week3?.w3_ratings || d.w3_ratings);
  extractNumbers(wr.week4?.w4_ratings || d.w4_ratings);

  if (ratings.length === 0) return '—';
  const sum = ratings.reduce((a, b) => a + b, 0);
  const avg = sum / ratings.length;
  return avg.toFixed(1);
};

export default function AdminDashboard() {
  const [records, setRecords] = useState<Submission[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isAuthorized, setIsAuthorized] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [pageSize, setPageSize] = useState<number | 'all'>(25);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Filters
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [filterCollege, setFilterCollege] = useState<string>('');
  const [filterYear, setFilterYear] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'latest' | 'oldest'>('latest');

  // CRUD States
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [mFullName, setMFullName] = useState<string>('');
  const [mEmail, setMEmail] = useState<string>('');
  const [mPhone, setMPhone] = useState<string>('');
  const [mCollege, setMCollege] = useState<string>('');
  const [mBranch, setMBranch] = useState<string>('');
  const [mYear, setMYear] = useState<string>('');

  const openCreateModal = () => {
    setModalMode('create');
    setEditingId(null);
    setMFullName('');
    setMEmail('');
    setMPhone('');
    setMCollege('');
    setMBranch('');
    setMYear('');
    setIsModalOpen(true);
  };

  const openEditModal = (submission: any) => {
    setModalMode('edit');
    setEditingId(submission.id);
    const sInfo = submission.data?.studentInfo || {};
    setMFullName(sInfo.fullName || '');
    setMEmail(sInfo.emailAddress || '');
    setMPhone(sInfo.phoneNumber || '');
    setMCollege(sInfo.college || '');
    setMBranch(sInfo.branch || '');
    setMYear(sInfo.yearOfStudy || '');
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this submission?')) return;
    try {
      const res = await fetch(`/api/submissions?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setRecords(records.filter(r => r.id !== id));
      } else {
        alert(data.message || 'Failed to delete record');
      }
    } catch (err) {
      alert('Error connecting to server.');
    }
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) return;
    if (!confirm(`Are you sure you want to delete ${selectedIds.length} selected submissions?`)) return;
    try {
      const res = await fetch('/api/submissions', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: selectedIds })
      });
      const data = await res.json();
      if (data.success) {
        setRecords(records.filter(r => !selectedIds.includes(r.id)));
        setSelectedIds([]);
      } else {
        alert(data.message || 'Failed to delete records');
      }
    } catch (err) {
      alert('Error connecting to server.');
    }
  };

  const handleModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const studentInfo = {
      fullName: mFullName,
      emailAddress: mEmail,
      phoneNumber: mPhone,
      college: mCollege,
      branch: mBranch,
      yearOfStudy: mYear
    };

    try {
      if (modalMode === 'create') {
        const payload = { data: { studentInfo } };
        const res = await fetch('/api/submissions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const resData = await res.json();
        if (resData.success) {
          setRecords([{ id: resData.id, created_at: resData.created_at, data: { studentInfo } }, ...records]);
          setIsModalOpen(false);
        } else {
          alert(resData.message || 'Failed to create record');
        }
      } else {
        const existingRecord = records.find(r => r.id === editingId);
        const updatedData = {
          ...existingRecord?.data,
          studentInfo
        };
        const res = await fetch('/api/submissions', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingId, data: updatedData })
        });
        const resData = await res.json();
        if (resData.success) {
          setRecords(records.map(r => r.id === editingId ? { ...r, data: updatedData } : r));
          setIsModalOpen(false);
        } else {
          alert(resData.message || 'Failed to update record');
        }
      }
    } catch (err) {
      alert('Error submitting changes.');
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('admin_auth') === 'true') {
      setIsAuthorized(true);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        setIsAuthorized(true);
        localStorage.setItem('admin_auth', 'true');
        setLoginError(null);
      } else {
        setLoginError(data.error || 'Invalid credentials.');
      }
    } catch (err) {
      setLoginError('An unexpected server error occurred.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_auth');
    setIsAuthorized(false);
  };

  const fetchSubmissions = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/submissions');
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setRecords(json.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load submissions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthorized) {
      fetchSubmissions();
    }
  }, [isAuthorized]);

  const toggleExpand = (id: string) => {
    setExpandedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const resetFilters = () => {
    setStartDate('');
    setEndDate('');
    setFilterCollege('');
    setFilterYear('');
    setSearchQuery('');
    setSortBy('latest');
  };

  // Filter & Sort Logic
  const filteredRecords = records.filter((r) => {
    const info = r.data?.studentInfo || {};
    const recordDate = new Date(r.created_at);

    if (startDate && recordDate < new Date(startDate)) return false;
    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      if (recordDate > end) return false;
    }

    if (filterCollege && !info.college?.toLowerCase().includes(filterCollege.toLowerCase())) return false;
    if (filterYear && info.yearOfStudy !== filterYear) return false;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const nameMatch = info.fullName?.toLowerCase().includes(query);
      const emailMatch = info.emailAddress?.toLowerCase().includes(query);
      if (!nameMatch && !emailMatch) return false;
    }

    return true;
  }).sort((a, b) => {
    const dateA = new Date(a.created_at).getTime();
    const dateB = new Date(b.created_at).getTime();
    return sortBy === 'latest' ? dateB - dateA : dateA - dateB;
  });

  // Pagination Logic
  const indexOfLastRecord = pageSize === 'all' ? filteredRecords.length : currentPage * (pageSize as number);
  const indexOfFirstRecord = pageSize === 'all' ? 0 : indexOfLastRecord - (pageSize as number);
  const currentRecords = filteredRecords.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = pageSize === 'all' ? 1 : Math.ceil(filteredRecords.length / (pageSize as number));

  // Reset page on filter/size change
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredRecords.length, pageSize]);

  const exportToCSV = () => {
    const recordsToExport = selectedIds.length > 0 
      ? filteredRecords.filter(r => selectedIds.includes(r.id)) 
      : filteredRecords;

    if (recordsToExport.length === 0) return;

    const flattenedRows: any[] = [];
    const allKeysSet = new Set<string>();
    const baseHeaders = ['Name', 'Email', 'Phone', 'College', 'Year', 'Branch', 'Date'];

    recordsToExport.forEach((r) => {
      const flat: any = {};
      
      flat['Name'] = r.data?.studentInfo?.fullName || '';
      flat['Email'] = r.data?.studentInfo?.emailAddress || '';
      flat['Phone'] = r.data?.studentInfo?.phoneNumber || '';
      flat['College'] = r.data?.studentInfo?.college || '';
      flat['Year'] = r.data?.studentInfo?.yearOfStudy || '';
      flat['Branch'] = r.data?.studentInfo?.branch || '';
      flat['Date'] = new Date(r.created_at).toLocaleDateString();

      const d = r.data || {};

      const flattenObj = (obj: any, prefix: string) => {
        if (!obj || typeof obj !== 'object') return;
        Object.entries(obj).forEach(([key, value]) => {
          if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
            flattenObj(value, `${prefix}${key}_`);
          } else if (Array.isArray(value)) {
            value.forEach((item, index) => {
              if (typeof item === 'object' && item !== null) {
                Object.entries(item).forEach(([subKey, subVal]) => {
                  flat[`${prefix}${key}_${index+1}_${subKey}`] = subVal !== null && subVal !== undefined ? String(subVal) : '';
                });
              } else {
                flat[`${prefix}${key}_${index+1}`] = item !== null && item !== undefined ? String(item) : '';
              }
            });
          } else {
            flat[`${prefix}${key}`] = value !== null && value !== undefined ? String(value) : '';
          }
        });
      };

      const partA = d.partA || d;
      flattenObj(partA.competencies || partA.generalRatings, 'PartA_Competency_');
      flattenObj(partA.readinessMCQ || partA.generalMCQs, 'PartA_MCQ_');
      flattenObj(partA.openReflections || partA.generalOpen, 'PartA_Open_');

      const week1 = d.weeklyReflections?.week1 || d;
      flattenObj(week1.w1_ratings || week1.mindsetRatings, 'Week1_Rating_');
      flattenObj(week1.swot, 'Week1_SWOT_');
      flattenObj(week1.limitingBeliefs, 'Week1_Belief_');
      if (week1.ownership) flat['Week1_Ownership'] = String(week1.ownership);

      const week2 = d.weeklyReflections?.week2 || d;
      flattenObj(week2.w2_ratings || week2.communicationRatings, 'Week2_Rating_');
      flattenObj(week2.prep, 'Week2_PREP_');
      if (week2.fearProgress) flat['Week2_FearProgress'] = String(week2.fearProgress);
      if (week2.comfortZone) flat['Week2_ComfortZone'] = String(week2.comfortZone);
      if (week2.starAnswer) flat['Week2_STAR'] = String(week2.starAnswer);

      const week3 = d.weeklyReflections?.week3 || d;
      flattenObj(week3.w3_ratings || week3.eiRatings, 'Week3_Rating_');
      flattenObj(week3.nvc, 'Week3_NVC_');
      if (week3.stressTool) flat['Week3_StressTool'] = String(week3.stressTool);
      if (week3.stressScenario) flat['Week3_StressScenario'] = String(week3.stressScenario);
      if (week3.discPrimary) flat['Week3_DISC_Primary'] = String(week3.discPrimary);
      if (week3.discChallenge) flat['Week3_DISC_Challenge'] = String(week3.discChallenge);

      const week4 = d.weeklyReflections?.week4 || d;
      flattenObj(week4.w4_ratings || week4.disciplineRatings, 'Week4_Rating_');
      flattenObj(week4.eisenhower, 'Week4_Eisenhower_');
      flattenObj({ habits: week4.habits }, 'Week4_');
      if (week4.smartGoal) flat['Week4_SMART'] = String(week4.smartGoal);
      if (week4.priorityAction) flat['Week4_PriorityAction'] = String(week4.priorityAction);
      if (week4.futureLetter) flat['Week4_FutureLetter'] = String(week4.futureLetter);

      const feedback = d.feedback || d;
      flattenObj(feedback.aspectRatings || feedback.fb_stars, 'Feedback_Stars_');
      if (feedback.needAssessment || feedback.fb_readiness) {
        flat['Feedback_Readiness'] = String(feedback.needAssessment || feedback.fb_readiness);
      }
      if (feedback.fb_impact) flat['Feedback_Impact'] = String(feedback.fb_impact);
      if (feedback.fb_recommend) flat['Feedback_Recommend'] = String(feedback.fb_recommend);
      if (feedback.fb_liked) flat['Feedback_Liked'] = String(feedback.fb_liked);
      if (feedback.fb_better) flat['Feedback_Better'] = String(feedback.fb_better);
      if (feedback.fb_breakthrough) flat['Feedback_Breakthrough'] = String(feedback.fb_breakthrough);
      if (feedback.fb_suggest) flat['Feedback_Suggest'] = String(feedback.fb_suggest);

      const flattenFallback = (obj: any, prefix: string = 'Raw_') => {
        if (!obj || typeof obj !== 'object') return;
        Object.entries(obj).forEach(([key, value]) => {
          if (['studentInfo'].includes(key)) return;
          const fullKey = `${prefix}${key}`;
          if (value === null || value === undefined) return;
          
          if (typeof value === 'object' && !Array.isArray(value)) {
            flattenFallback(value, `${fullKey}_`);
          } else if (Array.isArray(value)) {
            // Ignored
          } else {
            const captureKeys = Object.keys(flat);
            const exists = captureKeys.some(k => k.endsWith(key));
            if (!exists) {
              flat[fullKey] = String(value);
            }
          }
        });
      };
      flattenFallback(d);

      flattenedRows.push(flat);

      Object.keys(flat).forEach((key) => {
        if (!baseHeaders.includes(key)) {
          allKeysSet.add(key);
        }
      });
    });

    const dynamicHeaders = Array.from(allKeysSet).sort();
    const finalHeaders = [...baseHeaders, ...dynamicHeaders];

    const csvRows = flattenedRows.map((row) => {
      return finalHeaders.map((header) => {
        const val = row[header] || '';
        const escaped = val.replace(/"/g, '""');
        return `"${escaped}"`;
      });
    });

    const csvContent = [
      finalHeaders.map(h => `"${h}"`).join(','),
      ...csvRows.map(r => r.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `submissions_all_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAuthorized) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--teal-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
        <form onSubmit={handleLogin} style={{ background: 'var(--white)', padding: '2.5rem', borderRadius: '16px', width: '100%', maxWidth: '400px', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <Logo size={42} textColor="var(--dark)" />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--dark)', marginTop: '1rem' }}>Admin Gateway</h2>
            <p style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '4px' }}>Verify clearance to view responses</p>
          </div>

          {loginError && (
            <div style={{ background: '#FEE2E2', color: '#991B1B', padding: '10px', borderRadius: '8px', fontSize: '13px', marginBottom: '1.5rem', fontWeight: 600, border: '1px solid #FCA5A5', textAlign: 'center' }}>
              {loginError}
            </div>
          )}

          <div style={{ marginBottom: '1.2rem' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Username</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter admin username" style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '14px', color: 'var(--text)', outline: 'none' }} />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '14px', color: 'var(--text)', outline: 'none' }} />
          </div>

          <button type="submit" style={{ width: '100%', padding: '12px', background: 'var(--teal)', color: '#fff', border: 'none', borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(44, 177, 188, 0.3)' }}>Authorize Access</button>
        </form>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
        <div style={{ width: '40px', height: '40px', border: '4px solid rgba(0,0,0,0.1)', borderTop: '4px solid var(--teal)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <p style={{ fontSize: '14px', color: 'var(--muted)', fontWeight: 600 }}>Fetching Submissions...</p>
        <style>{`
          @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', padding: '2rem' }}>
      
      {/* Header */}
      <div style={{ maxWidth: '1200px', margin: '0 auto 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--white)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
        <div>
          <Logo size={40} textColor="var(--dark)" />
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--dark)', marginTop: '0.5rem' }}>Student Submissions</h1>
          <p style={{ fontSize: '14px', color: 'var(--muted)' }}>Total Submissions: {records.length}</p>
        </div>
        <button 
          onClick={handleLogout}
          style={{ padding: '8px 16px', background: '#EF4444', color: '#FFF', border: 'none', borderRadius: '8px', fontWeight: 700, fontSize: '13px', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', transition: 'opacity 0.2s' }}
          onMouseOver={(e) => e.currentTarget.style.opacity = '0.8'}
          onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
        >
          Logout 🔓
        </button>
      </div>

      {/* Result Info & Export */}
      <div style={{ maxWidth: '1200px', margin: '0 auto 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--muted)' }}>Showing {filteredRecords.length} results</p>
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 600, color: 'var(--muted)', cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={currentRecords.length > 0 && currentRecords.every(r => selectedIds.includes(r.id))}
              onChange={(e) => {
                if (e.target.checked) {
                  const newSelected = [...selectedIds];
                  currentRecords.forEach(r => {
                    if (!newSelected.includes(r.id)) newSelected.push(r.id);
                  });
                  setSelectedIds(newSelected);
                } else {
                  setSelectedIds(selectedIds.filter(id => !currentRecords.map(r => r.id).includes(id)));
                }
              }}
            />
            Select All on Page
          </label>
          <select 
            value={pageSize} 
            onChange={(e) => setPageSize(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            style={{ padding: '6px 10px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '13px', background: 'white', color: 'var(--text)', fontWeight: 600, cursor: 'pointer' }}
          >
            <option value={10}>10 per page</option>
            <option value={25}>25 per page</option>
            <option value={50}>50 per page</option>
            <option value={100}>100 per page</option>
            <option value="all">Show All</option>
          </select>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          {selectedIds.length > 0 && (
            <button 
              onClick={handleDeleteSelected}
              style={{ padding: '8px 16px', background: '#EF4444', color: 'var(--white)', border: 'none', borderRadius: '8px', fontWeight: 700, fontSize: '13px', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
            >
              🗑️ Delete Selected ({selectedIds.length})
            </button>
          )}
          <button 
            onClick={openCreateModal}
            style={{ padding: '8px 16px', background: 'var(--teal)', color: 'var(--white)', border: 'none', borderRadius: '8px', fontWeight: 700, fontSize: '13px', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
          >
            ➕ Add Manual Entry
          </button>
          <button 
            onClick={exportToCSV}
            style={{ padding: '8px 16px', background: 'var(--w4)', color: 'var(--white)', border: 'none', borderRadius: '8px', fontWeight: 700, fontSize: '13px', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
          >
            {selectedIds.length > 0 ? `📥 Export CSV (${selectedIds.length})` : '📥 Export CSV (Filtered)'}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ maxWidth: '1200px', margin: '0 auto 2rem', background: 'var(--white)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
        <div>
          <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Search</label>
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Name or email..." style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '13px' }} />
        </div>
        <div>
          <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Start Date</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '13px' }} />
        </div>
        <div>
          <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>End Date</label>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '13px' }} />
        </div>
        <div>
          <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>College</label>
          <input type="text" value={filterCollege} onChange={(e) => setFilterCollege(e.target.value)} placeholder="Filter by college..." style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '13px' }} />
        </div>
        <div>
          <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Year of Study</label>
          <select value={filterYear} onChange={(e) => setFilterYear(e.target.value)} style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '13px', background: 'white' }}>
            <option value="">All Years</option>
            {Array.from(new Set(records.map(r => r.data?.studentInfo?.yearOfStudy).filter(Boolean))).map((year: any) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Sort By</label>
          <select value={sortBy} onChange={(e: any) => setSortBy(e.target.value)} style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '13px', background: 'white' }}>
            <option value="latest">Latest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <button 
            onClick={resetFilters}
            style={{ width: '100%', padding: '8px', background: 'var(--bg)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: '8px', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Submissions List */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {currentRecords.length === 0 ? (
          <div style={{ background: 'var(--white)', padding: '3rem', borderRadius: '16px', textAlign: 'center', border: '1px solid var(--border)', color: 'var(--muted)' }}>
            <p style={{ fontSize: '16px', fontWeight: 600 }}>No submissions found matching filters.</p>
          </div>
        ) : (
          currentRecords.map((row) => {
            const isExpanded = expandedCards[row.id];

            // Data Extraction with Optional Chaining & Fallbacks
            const studentInfo = row.data?.studentInfo || {};

            // Part A
            const partA = row.data?.partA || {};
            const generalRatings = partA.generalRatings || row.data?.generalRatings || {};
            const generalMCQs = partA.generalMCQs || row.data?.generalMCQs || {};
            const generalOpen = partA.generalOpen || row.data?.generalOpen || {};

            // Week 1
            const week1 = row.data?.weeklyReflections?.week1 || {};
            const w1_ratings = week1.w1_ratings || row.data?.w1_ratings || {};
            const swot = week1.swot || row.data?.swot || {};
            const limitingBeliefs = week1.limitingBeliefs || row.data?.limitingBeliefs || {};
            const ownership = week1.ownership || row.data?.ownership || '';

            // Week 2
            const week2 = row.data?.weeklyReflections?.week2 || {};
            const w2_ratings = week2.w2_ratings || row.data?.w2_ratings || {};
            const prep = week2.prep || row.data?.prep || {};
            const fearProgress = week2.fearProgress || row.data?.fearProgress || '';
            const comfortZone = week2.comfortZone || row.data?.comfortZone || '';
            const starAnswer = week2.starAnswer || row.data?.starAnswer || '';

            // Week 3
            const week3 = row.data?.weeklyReflections?.week3 || {};
            const w3_ratings = week3.w3_ratings || row.data?.w3_ratings || {};
            const stressTool = week3.stressTool || row.data?.stressTool || '';
            const stressScenario = week3.stressScenario || row.data?.stressScenario || '';
            const nvc = week3.nvc || row.data?.nvc || {};
            const discPrimary = week3.discPrimary || row.data?.discPrimary || '';
            const discChallenge = week3.discChallenge || row.data?.discChallenge || '';

            // Week 4
            const week4 = row.data?.weeklyReflections?.week4 || {};
            const w4_ratings = week4.w4_ratings || row.data?.w4_ratings || {};
            const eisenhower = row.data?.eisenhower || {};
            const habits = week4.habits || row.data?.habits || [];
            const smartGoal = week4.smartGoal || row.data?.smartGoal || '';
            const priorityAction = week4.priorityAction || row.data?.priorityAction || '';
            const futureLetter = week4.futureLetter || row.data?.futureLetter || '';

            // Feedback
            const feedback = row.data?.feedback || {};
            const fb_stars = feedback.fb_stars || row.data?.fb_stars || {};
            const fb_readiness = feedback.fb_readiness || row.data?.fb_readiness || '';
            const fb_impact = feedback.fb_impact || row.data?.fb_impact || '';
            const fb_recommend = feedback.fb_recommend || row.data?.fb_recommend || '';
            const fb_liked = feedback.fb_liked || row.data?.fb_liked || '';
            const fb_better = feedback.fb_better || row.data?.fb_better || '';
            const fb_breakthrough = feedback.fb_breakthrough || row.data?.fb_breakthrough || '';
            const fb_suggest = feedback.fb_suggest || row.data?.fb_suggest || '';

            const completion = calculateCompletion(row.data);
            const score = calculateScore(row.data);
            const missing = getMissingSections(row.data);
            const completionColor = completion >= 80 ? '#10B981' : completion >= 50 ? '#F59E0B' : '#EF4444';

            return (
              <div key={row.id} style={{ 
                background: 'var(--white)', 
                borderRadius: '16px', 
                border: missing.length > 0 ? '1.5px solid #EF4444' : '1px solid var(--border)', 
                boxShadow: missing.length > 0 ? '0 4px 12px rgba(239, 68, 68, 0.1)' : '0 4px 6px -1px rgb(0 0 0 / 0.1)', 
                overflow: 'hidden' 
              }}>
                
                {/* Student Card Header (Summary) */}
                <div style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: isExpanded ? 'var(--teal-light)' : 'transparent', borderBottom: isExpanded ? '1px solid var(--border)' : 'none', transition: 'background 0.2s' }}>
                  <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                    <input 
                      type="checkbox" 
                      checked={selectedIds.includes(row.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedIds([...selectedIds, row.id]);
                        } else {
                          setSelectedIds(selectedIds.filter(id => id !== row.id));
                        }
                      }}
                      style={{ marginTop: '5px', width: '18px', height: '18px', cursor: 'pointer' }}
                    />
                    <div>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--dark)' }}>{studentInfo.fullName || 'Anonymous'}</h3>
                      <p style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '4px' }}>
                        {studentInfo.college || 'No College'} &bull; {studentInfo.yearOfStudy || 'No Year'}
                      </p>
                      <div style={{ display: 'flex', gap: '1rem', marginTop: '8px', fontSize: '12px', fontWeight: 600 }}>
                        <span style={{ color: 'var(--teal-dark)' }}>📧 {studentInfo.emailAddress || 'N/A'}</span>
                        <span style={{ color: 'var(--teal-dark)' }}>📞 {studentInfo.phoneNumber || 'N/A'}</span>
                      </div>

                      {/* Metrics Badge */}
                      <div style={{ display: 'flex', gap: '1.5rem', marginTop: '12px', alignItems: 'center' }}>
                        <div style={{ background: `${completionColor}15`, color: completionColor, padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, border: `1px solid ${completionColor}30` }}>
                          Completion: {completion}%
                        </div>
                        <div style={{ color: 'var(--text)', fontSize: '12px', fontWeight: 700 }}>
                          Score: <span style={{ color: 'var(--teal-dark)', fontSize: '14px' }}>{score}</span> / 10
                        </div>
                      </div>

                      {missing.length > 0 && (
                        <div style={{ marginTop: '12px', fontSize: '12px', color: '#EF4444', fontWeight: 600 }}>
                          <span style={{ textTransform: 'uppercase', fontSize: '10px', letterSpacing: '0.5px', color: 'var(--muted)', display: 'block', marginBottom: '4px' }}>Missing Sections:</span>
                          {missing.join(', ')}
                        </div>
                      )}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <button 
                      onClick={() => openEditModal(row)}
                      style={{ padding: '8px 16px', borderRadius: '30px', background: 'var(--teal-light)', color: 'var(--teal-dark)', border: '1px solid var(--teal)', fontWeight: 700, fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s' }}
                    >
                      ✏️ Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(row.id)}
                      style={{ padding: '8px 16px', borderRadius: '30px', background: '#FEE2E2', color: '#991B1B', border: '1px solid #FCA5A5', fontWeight: 700, fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s' }}
                    >
                      🗑️ Delete
                    </button>
                    <button 
                      onClick={() => toggleExpand(row.id)}
                      style={{ padding: '10px 20px', borderRadius: '30px', background: isExpanded ? 'var(--teal)' : 'var(--teal-dark)', color: 'var(--white)', border: 'none', fontWeight: 700, fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s' }}
                    >
                      {isExpanded ? 'Collapse Details ▲' : 'View Full Details ▼'}
                    </button>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', background: '#FAFAFA' }}>
                    
                    {/* 1. Student Info Section */}
                    <div style={{ background: 'var(--white)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                      <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--teal-dark)', borderBottom: '2px solid var(--teal-light)', paddingBottom: '8px', marginBottom: '1rem' }}>Student Information</h4>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
                        {[
                          { label: 'Full Name', value: studentInfo.fullName },
                          { label: 'Email', value: studentInfo.emailAddress },
                          { label: 'Phone', value: studentInfo.phoneNumber },
                          { label: 'College', value: studentInfo.college },
                          { label: 'Branch', value: studentInfo.branch },
                          { label: 'Year of Study', value: studentInfo.yearOfStudy },
                        ].map((item, i) => (
                          <div key={i}>
                            <span style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: 700, letterSpacing: '0.5px' }}>{item.label}</span>
                            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)', marginTop: '2px' }}>{item.value || 'N/A'}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 2. Part A — Self Analysis */}
                    <div style={{ background: 'var(--white)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                      <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--teal-dark)', borderBottom: '2px solid var(--teal-light)', paddingBottom: '8px', marginBottom: '1rem' }}>Part A — Self Analysis</h4>
                      
                      {/* Competency Ratings */}
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>Core Competency Ratings (1-10)</h5>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '8px' }}>
                          {Object.entries(generalRatings).length > 0 ? (
                            Object.entries(generalRatings).map(([key, value]: any) => (
                              <div key={key} style={{ background: 'var(--bg)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '12px' }}>
                                <span style={{ color: 'var(--muted)', textTransform: 'capitalize' }}>{key.replace(/^g_/, '').replace(/([A-Z])/g, ' $1')}: </span>
                                <strong style={{ color: 'var(--teal-dark)' }}>{value}/10</strong>
                              </div>
                            ))
                          ) : <p style={{ fontSize: '12px', color: 'var(--muted)', fontStyle: 'italic' }}>No ratings available.</p>}
                        </div>
                      </div>

                      {/* MCQs */}
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>Multiple Choice Questions</h5>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {Object.entries(generalMCQs).length > 0 ? (
                            Object.entries(generalMCQs).map(([key, value]: any) => (
                              <div key={key} style={{ background: 'var(--bg)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '12px' }}>
                                <div style={{ fontWeight: 700, color: 'var(--text)' }}>{key}:</div>
                                <div style={{ color: 'var(--teal-dark)', fontWeight: 600, marginTop: '4px' }}>{value}</div>
                              </div>
                            ))
                          ) : <p style={{ fontSize: '12px', color: 'var(--muted)', fontStyle: 'italic' }}>No MCQ responses available.</p>}
                        </div>
                      </div>

                      {/* Open Text */}
                      <div>
                        <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>Open Text Responses</h5>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {Object.entries(generalOpen).length > 0 ? (
                            Object.entries(generalOpen).map(([key, value]: any) => (
                              <div key={key} style={{ background: 'var(--bg)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '12px' }}>
                                <div style={{ fontWeight: 700, color: 'var(--text)', textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1')}:</div>
                                <div style={{ color: 'var(--text)', marginTop: '4px' }}>{value || 'N/A'}</div>
                              </div>
                            ))
                          ) : <p style={{ fontSize: '12px', color: 'var(--muted)', fontStyle: 'italic' }}>No open text responses available.</p>}
                        </div>
                      </div>
                    </div>

                    {/* 3. Week 1 — Identity */}
                    <div style={{ background: 'var(--white)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                      <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--w1)', borderBottom: '2px solid var(--w1-light)', paddingBottom: '8px', marginBottom: '1rem' }}>Week 1 — Identity Shift &amp; SWOT</h4>
                      
                      {/* Mindset Ratings */}
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>Mindset Ratings (1-10)</h5>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '8px' }}>
                          {Object.entries(w1_ratings).length > 0 ? (
                            Object.entries(w1_ratings).map(([key, value]: any) => (
                              <div key={key} style={{ background: 'var(--w1-bg)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--w1-light)', fontSize: '12px' }}>
                                <span style={{ color: 'var(--muted)', textTransform: 'capitalize' }}>{key.replace(/^w1_/, '').replace(/([A-Z])/g, ' $1')}: </span>
                                <strong style={{ color: 'var(--w1)' }}>{value}/10</strong>
                              </div>
                            ))
                          ) : <p style={{ fontSize: '12px', color: 'var(--muted)', fontStyle: 'italic' }}>No ratings available.</p>}
                        </div>
                      </div>

                      {/* SWOT */}
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>SWOT Analysis</h5>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                          {[
                            { label: 'Strengths', value: swot.strengths },
                            { label: 'Weaknesses', value: swot.weaknesses },
                            { label: 'Opportunities', value: swot.opportunities },
                            { label: 'Threats', value: swot.threats },
                          ].map((item, i) => (
                            <div key={i} style={{ background: 'var(--bg)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                              <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase' }}>{item.label}</span>
                              <div style={{ fontSize: '13px', color: 'var(--text)', marginTop: '4px' }}>{item.value || 'N/A'}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Limiting Beliefs */}
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>Limiting Beliefs &amp; Reframes</h5>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {limitingBeliefs.b1 || limitingBeliefs.b2 ? (
                            <>
                              {limitingBeliefs.b1 && (
                                <div style={{ background: 'var(--bg)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '12px' }}>
                                  <strong>Belief 1:</strong> {limitingBeliefs.b1} <br/>
                                  <strong style={{ color: 'var(--teal)' }}>Reframe 1:</strong> {limitingBeliefs.r1 || 'N/A'}
                                </div>
                              )}
                              {limitingBeliefs.b2 && (
                                <div style={{ background: 'var(--bg)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '12px' }}>
                                  <strong>Belief 2:</strong> {limitingBeliefs.b2} <br/>
                                  <strong style={{ color: 'var(--teal)' }}>Reframe 2:</strong> {limitingBeliefs.r2 || 'N/A'}
                                </div>
                              )}
                            </>
                          ) : <p style={{ fontSize: '12px', color: 'var(--muted)', fontStyle: 'italic' }}>No limiting beliefs recorded.</p>}
                        </div>
                      </div>

                      {/* Ownership */}
                      <div>
                        <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>Ownership Commitment: </span>
                        <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--w1)' }}>{ownership || 'N/A'}</span>
                      </div>
                    </div>

                    {/* 4. Week 2 — Communication */}
                    <div style={{ background: 'var(--white)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                      <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--w2)', borderBottom: '2px solid var(--w2-light)', paddingBottom: '8px', marginBottom: '1rem' }}>Week 2 — Impactful Communication</h4>
                      
                      {/* Communication Ratings */}
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>Communication Ratings (1-10)</h5>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '8px' }}>
                          {Object.entries(w2_ratings).length > 0 ? (
                            Object.entries(w2_ratings).map(([key, value]: any) => (
                              <div key={key} style={{ background: 'var(--w2-bg)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--w2-light)', fontSize: '12px' }}>
                                <span style={{ color: 'var(--muted)', textTransform: 'capitalize' }}>{key.replace(/^w2_/, '').replace(/([A-Z])/g, ' $1')}: </span>
                                <strong style={{ color: 'var(--w2)' }}>{value}/10</strong>
                              </div>
                            ))
                          ) : <p style={{ fontSize: '12px', color: 'var(--muted)', fontStyle: 'italic' }}>No ratings available.</p>}
                        </div>
                      </div>

                      {/* PREP */}
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>PREP Framework Practice</h5>
                        <div style={{ background: 'var(--bg)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '13px', lineHeight: '1.8' }}>
                          <strong>Point:</strong> {prep.point || 'N/A'} <br/>
                          <strong>Reason:</strong> {prep.reason || 'N/A'} <br/>
                          <strong>Example:</strong> {prep.example || 'N/A'} <br/>
                          <strong>Closing:</strong> {prep.closing || 'N/A'}
                        </div>
                      </div>

                      {/* Open Responses */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <strong style={{ fontSize: '12px', color: 'var(--muted)' }}>Speaking Fear Answer:</strong>
                          <div style={{ fontSize: '13px', color: 'var(--text)', background: 'var(--bg)', padding: '10px', borderRadius: '8px', marginTop: '4px' }}>{fearProgress || 'N/A'}</div>
                        </div>
                        <div>
                          <strong style={{ fontSize: '12px', color: 'var(--muted)' }}>Comfort Zone:</strong>
                          <div style={{ fontSize: '13px', color: 'var(--text)', background: 'var(--bg)', padding: '10px', borderRadius: '8px', marginTop: '4px' }}>{comfortZone || 'N/A'}</div>
                        </div>
                        <div>
                          <strong style={{ fontSize: '12px', color: 'var(--muted)' }}>STAR Answer Strategy:</strong>
                          <div style={{ fontSize: '13px', color: 'var(--text)', background: 'var(--bg)', padding: '10px', borderRadius: '8px', marginTop: '4px' }}>{starAnswer || 'N/A'}</div>
                        </div>
                      </div>
                    </div>

                    {/* 5. Week 3 — Emotional Intelligence */}
                    <div style={{ background: 'var(--white)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                      <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--w3)', borderBottom: '2px solid var(--w3-light)', paddingBottom: '8px', marginBottom: '1rem' }}>Week 3 — Emotional Intelligence</h4>
                      
                      {/* EI Ratings */}
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>Emotional Intelligence Ratings (1-10)</h5>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '8px' }}>
                          {Object.entries(w3_ratings).length > 0 ? (
                            Object.entries(w3_ratings).map(([key, value]: any) => (
                              <div key={key} style={{ background: 'var(--w3-bg)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '12px' }}>
                                <span style={{ color: 'var(--muted)', textTransform: 'capitalize' }}>{key.replace(/^w3_/, '').replace(/([A-Z])/g, ' $1')}: </span>
                                <strong style={{ color: 'var(--w3)' }}>{value}/10</strong>
                              </div>
                            ))
                          ) : <p style={{ fontSize: '12px', color: 'var(--muted)', fontStyle: 'italic' }}>No ratings available.</p>}
                        </div>
                      </div>

                      {/* Stress & NVC */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ background: 'var(--bg)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase' }}>Stress Mastery</span>
                          <div style={{ fontSize: '13px', marginTop: '6px' }}>
                            <strong>Tool Used:</strong> {stressTool || 'N/A'} <br/>
                            <strong>Scenario:</strong> {stressScenario || 'N/A'}
                          </div>
                        </div>
                        <div style={{ background: 'var(--bg)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase' }}>Non-Violent Communication</span>
                          <div style={{ fontSize: '13px', marginTop: '6px', lineHeight: '1.6' }}>
                            <strong>Obs:</strong> {nvc.observation || 'N/A'} <br/>
                            <strong>Feel:</strong> {nvc.feeling || 'N/A'} <br/>
                            <strong>Need:</strong> {nvc.need || 'N/A'} <br/>
                            <strong>Req:</strong> {nvc.request || 'N/A'}
                          </div>
                        </div>
                      </div>

                      {/* DISC */}
                      <div style={{ background: 'var(--bg)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase' }}>DISC Profile</span>
                        <div style={{ fontSize: '13px', marginTop: '6px' }}>
                          <strong>Type:</strong> {discPrimary || 'N/A'} <br/>
                          <strong>Challenge:</strong> {discChallenge || 'N/A'}
                        </div>
                      </div>
                    </div>

                    {/* 6. Week 4 — Discipline & Execution */}
                    <div style={{ background: 'var(--white)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                      <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--w4)', borderBottom: '2px solid var(--w4-light)', paddingBottom: '8px', marginBottom: '1rem' }}>Week 4 — Discipline &amp; Execution</h4>
                      
                      {/* Discipline Ratings */}
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>Discipline Ratings (1-10)</h5>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '8px' }}>
                          {Object.entries(w4_ratings).length > 0 ? (
                            Object.entries(w4_ratings).map(([key, value]: any) => (
                              <div key={key} style={{ background: 'var(--w4-bg)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--w4-light)', fontSize: '12px' }}>
                                <span style={{ color: 'var(--muted)', textTransform: 'capitalize' }}>{key.replace(/^w4_/, '').replace(/([A-Z])/g, ' $1')}: </span>
                                <strong style={{ color: 'var(--w4)' }}>{value}/10</strong>
                              </div>
                            ))
                          ) : <p style={{ fontSize: '12px', color: 'var(--muted)', fontStyle: 'italic' }}>No ratings available.</p>}
                        </div>
                      </div>

                      {/* Eisenhower */}
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>Eisenhower Matrix</h5>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                          {[
                            { label: 'Q1 (Urgent/Imp)', value: eisenhower.q1, bg: 'rgba(235, 87, 87, 0.05)', color: '#C0392B' },
                            { label: 'Q2 (Not Urgent/Imp)', value: eisenhower.q2, bg: 'rgba(39, 174, 96, 0.05)', color: '#1E8449' },
                            { label: 'Q3 (Urgent/Not Imp)', value: eisenhower.q3, bg: 'rgba(242, 153, 74, 0.05)', color: '#E67E22' },
                            { label: 'Q4 (Not Urgent/Not Imp)', value: eisenhower.q4, bg: 'rgba(44, 177, 188, 0.05)', color: '#2CB1BC' },
                          ].map((item, i) => (
                            <div key={i} style={{ background: item.bg, padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                              <span style={{ fontSize: '11px', fontWeight: 800, color: item.color, textTransform: 'uppercase' }}>{item.label}</span>
                              <div style={{ fontSize: '12px', color: 'var(--text)', marginTop: '4px' }}>{item.value || 'N/A'}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Habits */}
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>5 Core Habits</h5>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {habits.length > 0 ? (
                            habits.map((h: any, i: number) => (
                              <div key={i} style={{ fontSize: '13px', background: 'var(--bg)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                                <span><strong>{i+1}.</strong> {h.habit || 'N/A'}</span>
                                <span style={{ fontSize: '11px', color: 'var(--w4)', fontWeight: 700 }}>{h.status || 'Not started'}</span>
                              </div>
                            ))
                          ) : <p style={{ fontSize: '12px', color: 'var(--muted)', fontStyle: 'italic' }}>No habits recorded.</p>}
                        </div>
                      </div>

                      {/* Goals */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <strong style={{ fontSize: '12px', color: 'var(--muted)' }}>SMART Goal:</strong>
                          <div style={{ fontSize: '13px', color: 'var(--text)', background: 'var(--bg)', padding: '10px', borderRadius: '8px', marginTop: '4px' }}>{smartGoal || 'N/A'}</div>
                        </div>
                        <div>
                          <strong style={{ fontSize: '12px', color: 'var(--muted)' }}>90-Day Priority Action:</strong>
                          <div style={{ fontSize: '13px', color: 'var(--text)', background: 'var(--bg)', padding: '10px', borderRadius: '8px', marginTop: '4px' }}>{priorityAction || 'N/A'}</div>
                        </div>
                        {futureLetter && (
                          <div>
                            <strong style={{ fontSize: '12px', color: 'var(--muted)' }}>Letter to Future Self:</strong>
                            <div style={{ fontSize: '13px', color: 'var(--text)', background: 'var(--bg)', padding: '10px', borderRadius: '8px', marginTop: '4px', whiteSpace: 'pre-wrap' }}>{futureLetter}</div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* 7. Feedback */}
                    <div style={{ background: 'var(--white)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                      <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--teal-dark)', borderBottom: '2px solid var(--teal-light)', paddingBottom: '8px', marginBottom: '1rem' }}>Feedback</h4>
                      
                      {/* Star Ratings */}
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>Program Ratings (Stars)</h5>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '8px' }}>
                          {Object.entries(fb_stars).length > 0 ? (
                            Object.entries(fb_stars).map(([key, value]: any) => (
                              <div key={key} style={{ background: 'var(--bg)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '12px' }}>
                                <span style={{ color: 'var(--muted)', textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1')}: </span>
                                <strong style={{ color: 'var(--gold)' }}>{'★'.repeat(value)}{'☆'.repeat(5-value)} ({value}/5)</strong>
                              </div>
                            ))
                          ) : <p style={{ fontSize: '12px', color: 'var(--muted)', fontStyle: 'italic' }}>No star ratings available.</p>}
                        </div>
                      </div>

                      {/* Need Assessment */}
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h5 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>Need Assessment</h5>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
                          <div><strong>Corporate Readiness:</strong> {fb_readiness || 'N/A'}</div>
                          <div><strong>Most Impactful Week:</strong> {fb_impact || 'N/A'}</div>
                          <div><strong>Would Recommend:</strong> {fb_recommend || 'N/A'}</div>
                        </div>
                      </div>

                      {/* Open Feedback */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                          { label: 'What you liked MOST', value: fb_liked },
                          { label: 'What could be BETTER', value: fb_better },
                          { label: 'BIGGEST personal breakthrough', value: fb_breakthrough },
                          { label: 'Message/Suggestion for LEAP Team', value: fb_suggest },
                        ].map((item, i) => (
                          <div key={i}>
                            <strong style={{ fontSize: '12px', color: 'var(--muted)' }}>{item.label}:</strong>
                            <div style={{ fontSize: '13px', color: 'var(--text)', background: 'var(--bg)', padding: '10px', borderRadius: '8px', marginTop: '4px' }}>{item.value || 'N/A'}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}
              </div>
            );
          })
        )}

        {/* Pagination Controls */}
        {pageSize !== 'all' && totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '1.5rem' }}>
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              style={{ padding: '8px 16px', background: 'var(--white)', border: '1px solid var(--border)', borderRadius: '8px', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', color: currentPage === 1 ? 'var(--muted)' : 'var(--text)', fontWeight: 600 }}
            >
              ◀ Previous
            </button>
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)' }}>
              Page {currentPage} of {totalPages}
            </span>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              style={{ padding: '8px 16px', background: 'var(--white)', border: '1px solid var(--border)', borderRadius: '8px', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', color: currentPage === totalPages ? 'var(--muted)' : 'var(--text)', fontWeight: 600 }}
            >
              Next ▶
            </button>
          </div>
        )}
      </div>
      {/* CRUD Modal */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ background: 'var(--white)', padding: '2rem', borderRadius: '16px', width: '100%', maxWidth: '500px', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', position: 'relative' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--dark)', marginBottom: '1.5rem' }}>
              {modalMode === 'create' ? '➕ Create Manual Entry' : '✏️ Edit Student Info'}
            </h3>

            <form onSubmit={handleModalSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Full Name</label>
                <input type="text" required value={mFullName} onChange={(e) => setMFullName(e.target.value)} placeholder="Full Name" style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '14px', color: 'var(--text)', outline: 'none' }} />
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Email Address</label>
                <input type="email" required value={mEmail} onChange={(e) => setMEmail(e.target.value)} placeholder="Email Address" style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '14px', color: 'var(--text)', outline: 'none' }} />
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Phone Number</label>
                <input type="text" value={mPhone} onChange={(e) => setMPhone(e.target.value)} placeholder="Phone Number" style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '14px', color: 'var(--text)', outline: 'none' }} />
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>College</label>
                <input type="text" value={mCollege} onChange={(e) => setMCollege(e.target.value)} placeholder="College" style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '14px', color: 'var(--text)', outline: 'none' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Branch</label>
                  <input type="text" value={mBranch} onChange={(e) => setMBranch(e.target.value)} placeholder="Branch" style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '14px', color: 'var(--text)', outline: 'none' }} />
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '6px' }}>Year of Study</label>
                  <input type="text" value={mYear} onChange={(e) => setMYear(e.target.value)} placeholder="Year of Study" style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--border)', borderRadius: '8px', fontSize: '14px', color: 'var(--text)', outline: 'none' }} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" style={{ flex: 1, padding: '12px', background: 'var(--teal)', color: '#fff', border: 'none', borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(44, 177, 188, 0.3)' }}>
                  {modalMode === 'create' ? 'Save Entry' : 'Update Entry'}
                </button>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ flex: 1, padding: '12px', background: 'var(--border)', color: 'var(--text)', border: 'none', borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer' }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
