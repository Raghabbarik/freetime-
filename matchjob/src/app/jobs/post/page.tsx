'use client';

import { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';

const CATEGORIES = [
  'Food & Cafe', 'Retail / Shop', 'Education / Tuition', 'Tech / Startup',
  'Delivery / Logistics', 'Event Management', 'Media & Design', 'Others',
];

const RED_FLAGS = [
  'asking money from applicants',
  'deposit required',
  'work from home earn daily',
  'no experience required earn lakhs',
  'send money first',
  'guaranteed income',
  'telegram group link',
  'whatsapp only contact',
];

function detectRedFlags(text: string): string[] {
  const lower = text.toLowerCase();
  return RED_FLAGS.filter((flag) => lower.includes(flag));
};

export default function PostJobPage() {
  const [form, setForm] = useState({
    title: '', description: '', salary: '', salaryPeriod: 'day',
    hours: '', shift: '', location: '', category: '', skills: '',
    isRemote: false,
  });
  const [loading, setLoading] = useState(false);
  const [redFlags, setRedFlags] = useState<string[]>([]);

  const handleDescChange = (val: string) => {
    setForm((f) => ({ ...f, description: val }));
    setRedFlags(detectRedFlags(val + ' ' + form.title));
  };

  const handleTitleChange = (val: string) => {
    setForm((f) => ({ ...f, title: val }));
    setRedFlags(detectRedFlags(form.description + ' ' + val));
  };

  const handlePost = async () => {
    if (!form.title || !form.description || !form.salary) {
      toast.error('Fill in all required fields');
      return;
    }
    if (redFlags.length > 0) {
      toast.error('Please fix the red flag warnings first');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    toast.success('Job posted successfully! 🎉 Candidates will start matching soon.');
    window.history.back();
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingBottom: '40px' }}>
      
      <header style={{ padding: '20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--bg-surface)' }}>
        <button onClick={() => window.history.back()} style={{ background: 'none', border: 'none', color: '#9898B8', cursor: 'pointer', fontSize: '20px' }}>←</button>
        <h1 className="heading-md">Post a Job</h1>
      </header>

      <div style={{ padding: '20px', maxWidth: '480px', margin: '0 auto' }}>

        {/* Red flag detection banner */}
        {redFlags.length > 0 && (
          <div className="red-flag-banner" style={{ marginBottom: '20px', animation: 'slideUp 0.3s ease' }}>
            <span style={{ fontSize: '20px', flexShrink: 0 }}>🚨</span>
            <div>
              <p style={{ fontSize: '13px', fontWeight: 600, color: '#FF6B6B', marginBottom: '4px' }}>AI Red Flag Detected!</p>
              <p style={{ fontSize: '12px', color: '#9898B8', lineHeight: 1.5 }}>
                Your job description contains suspicious phrases: <strong style={{ color: '#FF9F43' }}>{redFlags.join(', ')}</strong>. 
                Remove these to pass verification.
              </p>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Basic info */}
          <div className="glass" style={{ borderRadius: '20px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#5A5A7A', textTransform: 'uppercase', letterSpacing: '1px' }}>📋 Job Details</h3>
            
            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Job Title *</label>
              <input type="text" placeholder="e.g., Cafe Helper, Social Media Manager" value={form.title} onChange={(e) => handleTitleChange(e.target.value)} className="input-field" id="job-title" />
            </div>

            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Category *</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {CATEGORIES.map((c) => (
                  <button key={c} onClick={() => setForm((f) => ({ ...f, category: c }))}
                    style={{ padding: '7px 12px', borderRadius: '100px', border: '1.5px solid', cursor: 'pointer', fontSize: '12px', fontWeight: 500, transition: 'all 0.2s ease', background: form.category === c ? 'rgba(255,107,107,0.15)' : 'transparent', borderColor: form.category === c ? '#FF6B6B' : 'var(--border-subtle)', color: form.category === c ? '#FF6B6B' : '#9898B8' }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>
                Job Description *
                <span style={{ fontSize: '11px', color: '#5A5A7A', fontWeight: 400, marginLeft: '8px' }}>AI scam detection is ON</span>
              </label>
              <textarea
                placeholder="Describe the role, responsibilities, and requirements. Be honest and transparent."
                value={form.description}
                onChange={(e) => handleDescChange(e.target.value)}
                className="input-field"
                rows={5}
                id="job-desc"
                style={{ borderColor: redFlags.length > 0 ? '#FF6B6B' : undefined }}
              />
            </div>
          </div>

          {/* Compensation */}
          <div className="glass" style={{ borderRadius: '20px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#5A5A7A', textTransform: 'uppercase', letterSpacing: '1px' }}>💰 Compensation</h3>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ flex: 2 }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Salary (₹) *</label>
                <input type="number" placeholder="500" value={form.salary} onChange={(e) => setForm((f) => ({ ...f, salary: e.target.value }))} className="input-field" id="job-salary" />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Per</label>
                <select value={form.salaryPeriod} onChange={(e) => setForm((f) => ({ ...f, salaryPeriod: e.target.value }))} className="input-field" id="job-salary-period">
                  <option value="day">Day</option>
                  <option value="week">Week</option>
                  <option value="month">Month</option>
                  <option value="hour">Hour</option>
                </select>
              </div>
            </div>

            <div style={{ background: 'rgba(107,203,119,0.1)', border: '1px solid rgba(107,203,119,0.2)', borderRadius: '12px', padding: '12px', display: 'flex', gap: '10px' }}>
              <span style={{ fontSize: '16px' }}>✅</span>
              <div>
                <p style={{ fontSize: '12px', fontWeight: 600, color: '#6BCB77', marginBottom: '2px' }}>Transparent Salary Policy</p>
                <p style={{ fontSize: '11px', color: '#9898B8' }}>By posting here, you agree to pay the stated amount. Payment complaints can lead to account ban.</p>
              </div>
            </div>
          </div>

          {/* Schedule */}
          <div className="glass" style={{ borderRadius: '20px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#5A5A7A', textTransform: 'uppercase', letterSpacing: '1px' }}>🕐 Schedule & Location</h3>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Hours per Day</label>
                <input type="text" placeholder="4 hours" value={form.hours} onChange={(e) => setForm((f) => ({ ...f, hours: e.target.value }))} className="input-field" id="job-hours" />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Shift</label>
                <select value={form.shift} onChange={(e) => setForm((f) => ({ ...f, shift: e.target.value }))} className="input-field" id="job-shift">
                  <option value="">Select</option>
                  <option value="Morning">🌅 Morning</option>
                  <option value="Afternoon">☀️ Afternoon</option>
                  <option value="Evening">🌆 Evening</option>
                  <option value="Night">🌙 Night</option>
                  <option value="Flexible">🔄 Flexible</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Location / Area</label>
              <input type="text" placeholder="e.g., Saheed Nagar, Bhubaneswar" value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} className="input-field" id="job-location" />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--bg-elevated)', borderRadius: '14px' }}>
              <div>
                <p style={{ fontSize: '14px', fontWeight: 600, color: '#F0F0FF' }}>Remote / Work From Home</p>
                <p style={{ fontSize: '12px', color: '#5A5A7A' }}>Candidate can work from anywhere</p>
              </div>
              <label className="toggle">
                <input type="checkbox" checked={form.isRemote} onChange={(e) => setForm((f) => ({ ...f, isRemote: e.target.checked }))} id="job-remote" />
                <span className="toggle-slider" />
              </label>
            </div>
          </div>

          {/* Skills */}
          <div className="glass" style={{ borderRadius: '20px', padding: '20px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#5A5A7A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>⚡ Required Skills</h3>
            <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Skills (comma-separated)</label>
            <input type="text" placeholder="Communication, MS Office, Basic English" value={form.skills} onChange={(e) => setForm((f) => ({ ...f, skills: e.target.value }))} className="input-field" id="job-skills" />
          </div>

          {/* Post button */}
          <button
            className="btn-primary"
            onClick={handlePost}
            disabled={loading || redFlags.length > 0}
            style={{ width: '100%', fontSize: '16px', padding: '18px', opacity: loading || redFlags.length > 0 ? 0.7 : 1, background: redFlags.length > 0 ? '#3A2A2A' : 'linear-gradient(135deg, #6C63FF, #9B8FFF)' }}
            id="btn-post-job"
          >
            {loading ? '⏳ Posting Job...' : redFlags.length > 0 ? '🚨 Fix Red Flags First' : '🚀 Post Job Now'}
          </button>

          <p style={{ textAlign: 'center', fontSize: '12px', color: '#5A5A7A', lineHeight: 1.6 }}>
            Jobs are reviewed by our AI moderation system. Suspicious listings are removed within minutes.
          </p>
        </div>
      </div>
    </div>
  );
}
