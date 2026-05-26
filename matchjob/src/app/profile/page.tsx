'use client';

import { useState } from 'react';
import Link from 'next/link';
import BottomNav from '@/components/BottomNav';

const MOCK_USER = {
  name: 'Raghab Barik',
  phone: '+91 98765 43210',
  college: 'KIIT University',
  city: 'Bhubaneswar',
  location: 'Patia',
  bio: 'KIIT student passionate about web development and design. Looking for part-time work in tech or creative fields.',
  skills: ['React', 'Canva', 'Video Editing', 'Photoshop', 'Content Writing'],
  availability: ['Evening (6PM–10PM)', 'Weekends Only'],
  trustScore: 92,
  rating: 4.8,
  totalJobs: 3,
  experience: '1 year',
  verifications: {
    phone: true,
    studentId: true,
    aadhaar: false,
    pan: false,
  },
};

function TrustScoreRing({ score }: { score: number }) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const color = score >= 80 ? '#6BCB77' : score >= 60 ? '#FFD93D' : '#FF6B6B';

  return (
    <div className="trust-ring" style={{ width: 90, height: 90 }}>
      <svg width="90" height="90" viewBox="0 0 90 90">
        <circle cx="45" cy="45" r={radius} fill="none" stroke="var(--bg-elevated)" strokeWidth="6" />
        <circle
          cx="45" cy="45" r={radius} fill="none"
          stroke={color} strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${progress} ${circumference}`}
          style={{ transition: 'stroke-dasharray 1s ease', filter: `drop-shadow(0 0 6px ${color}88)` }}
        />
      </svg>
      <div className="trust-ring-value" style={{ color }}>
        <div style={{ fontSize: '20px', fontWeight: 900, lineHeight: 1 }}>{score}</div>
        <div style={{ fontSize: '9px', color: '#9898B8', textAlign: 'center', fontWeight: 500 }}>TRUST</div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const [user] = useState(MOCK_USER);
  const [editMode, setEditMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'jobs' | 'reviews'>('profile');

  const verifCount = Object.values(user.verifications).filter(Boolean).length;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingBottom: '100px' }}>
      
      {/* Header banner */}
      <div style={{ height: 120, background: 'linear-gradient(135deg, rgba(108,99,255,0.4), rgba(255,107,107,0.2))', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 16, right: 16 }}>
          <button
            onClick={() => setEditMode(!editMode)}
            className={editMode ? 'btn-primary' : 'btn-secondary'}
            style={{ padding: '8px 16px', fontSize: '13px' }}
            id="btn-edit-profile"
          >
            {editMode ? '💾 Save' : '✏️ Edit'}
          </button>
        </div>
        <div style={{ position: 'absolute', top: 16, left: 16 }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <span style={{ fontSize: '16px', fontWeight: 800, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Skill<span style={{ color: '#6C63FF' }}>Swipe</span>
            </span>
          </Link>
        </div>
      </div>

      {/* Avatar + basic info */}
      <div style={{ padding: '0 20px 20px', position: 'relative' }}>
        {/* Avatar */}
        <div style={{ marginTop: '-36px', marginBottom: '12px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #6C63FF, #9B8FFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', border: '3px solid var(--bg-base)', boxShadow: '0 4px 20px rgba(108,99,255,0.4)' }}>
              👤
            </div>
            {editMode && (
              <div style={{ position: 'absolute', bottom: 0, right: 0, width: 24, height: 24, borderRadius: '50%', background: '#6C63FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', cursor: 'pointer', border: '2px solid var(--bg-base)' }}>
                📷
              </div>
            )}
          </div>
          <TrustScoreRing score={user.trustScore} />
        </div>

        <h1 style={{ fontSize: '22px', fontWeight: 800, fontFamily: 'Plus Jakarta Sans, sans-serif', marginBottom: '4px' }}>{user.name}</h1>
        <p style={{ fontSize: '13px', color: '#9898B8', marginBottom: '8px' }}>📍 {user.location}, {user.city} · 🎓 {user.college}</p>
        
        {/* Stats row */}
        <div style={{ display: 'flex', gap: '20px', marginBottom: '12px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '18px', fontWeight: 800, color: '#F0F0FF' }}>{user.totalJobs}</div>
            <div style={{ fontSize: '11px', color: '#5A5A7A' }}>Jobs Done</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '18px', fontWeight: 800, color: '#F0F0FF' }}>⭐ {user.rating}</div>
            <div style={{ fontSize: '11px', color: '#5A5A7A' }}>Rating</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '18px', fontWeight: 800, color: '#F0F0FF' }}>{verifCount}/4</div>
            <div style={{ fontSize: '11px', color: '#5A5A7A' }}>Verified</div>
          </div>
        </div>

        {/* Verification badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
          {user.verifications.phone && <span className="badge-verified">📱 Phone</span>}
          {user.verifications.studentId && <span className="badge-verified">🎓 Student ID</span>}
          {user.verifications.aadhaar && <span className="badge-verified">🪪 Aadhaar</span>}
          {!user.verifications.aadhaar && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '100px', background: 'rgba(255,159,67,0.15)', color: '#FF9F43', border: '1px solid rgba(255,159,67,0.3)', textTransform: 'uppercase', letterSpacing: '0.5px', cursor: 'pointer' }}>
              + Add Aadhaar
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border-subtle)', padding: '0 20px' }}>
        {(['profile', 'jobs', 'reviews'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1, padding: '12px 0', border: 'none', background: 'none', cursor: 'pointer',
              fontSize: '13px', fontWeight: 600, textTransform: 'capitalize', transition: 'all 0.2s ease',
              color: activeTab === tab ? '#9B8FFF' : '#9898B8',
              borderBottom: activeTab === tab ? '2px solid #6C63FF' : '2px solid transparent',
            }}
            id={`tab-${tab}`}
          >
            {tab === 'profile' ? '👤 Profile' : tab === 'jobs' ? '💼 Jobs' : '⭐ Reviews'}
          </button>
        ))}
      </div>

      <div style={{ padding: '20px' }}>

        {activeTab === 'profile' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', animation: 'fadeIn 0.3s ease' }}>
            
            {/* Bio */}
            <div>
              <h3 className="heading-md" style={{ marginBottom: '8px', fontSize: '15px' }}>About Me</h3>
              {editMode ? (
                <textarea defaultValue={user.bio} className="input-field" rows={3} id="edit-bio" />
              ) : (
                <p style={{ fontSize: '14px', color: '#9898B8', lineHeight: 1.7 }}>{user.bio}</p>
              )}
            </div>

            {/* Skills */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h3 className="heading-md" style={{ fontSize: '15px' }}>Skills</h3>
                {editMode && <button style={{ background: 'none', border: 'none', color: '#9B8FFF', fontSize: '13px', cursor: 'pointer' }}>+ Add Skill</button>}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {user.skills.map((skill) => (
                  <div key={skill} className="chip" style={{ fontSize: '13px', padding: '6px 14px' }}>
                    {skill}
                    {editMode && <span style={{ marginLeft: '6px', cursor: 'pointer', opacity: 0.6 }}>✕</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div>
              <h3 className="heading-md" style={{ fontSize: '15px', marginBottom: '10px' }}>Availability</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {user.availability.map((av) => (
                  <div key={av} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', background: 'var(--bg-elevated)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                    <span style={{ fontSize: '14px' }}>🕐</span>
                    <span style={{ fontSize: '13px', color: '#9898B8' }}>{av}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verification status */}
            <div>
              <h3 className="heading-md" style={{ fontSize: '15px', marginBottom: '10px' }}>Verification Status</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  { key: 'phone', label: 'Phone Number', icon: '📱', done: user.verifications.phone },
                  { key: 'studentId', label: 'Student ID', icon: '🎓', done: user.verifications.studentId },
                  { key: 'aadhaar', label: 'Aadhaar Card', icon: '🪪', done: user.verifications.aadhaar },
                  { key: 'pan', label: 'PAN Card', icon: '💳', done: user.verifications.pan },
                ].map((v) => (
                  <div key={v.key} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'var(--bg-elevated)', borderRadius: '14px', border: '1px solid var(--border-subtle)' }}>
                    <span style={{ fontSize: '18px' }}>{v.icon}</span>
                    <span style={{ flex: 1, fontSize: '14px', color: '#9898B8' }}>{v.label}</span>
                    {v.done ? (
                      <span className="badge-verified">✓ Verified</span>
                    ) : (
                      <button style={{ background: 'none', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '4px 10px', color: '#9B8FFF', fontSize: '12px', cursor: 'pointer' }}>
                        Add +
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Danger zone */}
            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
              <Link href="/login" style={{ textDecoration: 'none' }}>
                <button style={{ width: '100%', padding: '12px', background: 'rgba(255,107,107,0.1)', border: '1px solid rgba(255,107,107,0.2)', borderRadius: '12px', color: '#FF6B6B', cursor: 'pointer', fontSize: '14px', fontWeight: 600 }} id="btn-logout">
                  🚪 Log Out
                </button>
              </Link>
            </div>
          </div>
        )}

        {activeTab === 'jobs' && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            {[
              { title: 'Social Media Manager', company: 'TechStart India', date: 'Jan 2024', salary: '₹8,000/month', rating: 5 },
              { title: 'Graphic Design Intern', company: 'PixelCraft Studio', date: 'Dec 2023', salary: '₹5,000/month', rating: 4 },
              { title: 'Math Tutor', company: 'LearnFast Tuitions', date: 'Nov 2023', salary: '₹300/day', rating: 5 },
            ].map((job, i) => (
              <div key={i} className="card" style={{ padding: '16px', marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 700, fontSize: '14px', color: '#F0F0FF' }}>{job.title}</span>
                  <span style={{ fontSize: '12px', color: '#5A5A7A' }}>{job.date}</span>
                </div>
                <p style={{ fontSize: '13px', color: '#9898B8', marginBottom: '8px' }}>{job.company}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '13px', color: '#6BCB77', fontWeight: 600 }}>{job.salary}</span>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {Array.from({ length: 5 }, (_, j) => (
                      <span key={j} style={{ fontSize: '14px', color: j < job.rating ? '#FFD93D' : '#2A2A3A' }}>⭐</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            {[
              { from: 'Cafe Aroma', text: 'Very punctual and professional. Great communication skills. Would hire again!', rating: 5, date: 'Jan 2024' },
              { from: 'PixelCraft Studio', text: 'Raghab delivered quality designs on time. Creative and hardworking.', rating: 4, date: 'Dec 2023' },
            ].map((r, i) => (
              <div key={i} className="card" style={{ padding: '16px', marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontWeight: 700, fontSize: '14px', color: '#F0F0FF' }}>🏢 {r.from}</span>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {Array.from({ length: 5 }, (_, j) => (
                      <span key={j} style={{ fontSize: '12px', color: j < r.rating ? '#FFD93D' : '#2A2A3A' }}>⭐</span>
                    ))}
                  </div>
                </div>
                <p style={{ fontSize: '13px', color: '#9898B8', lineHeight: 1.6, marginBottom: '6px' }}>&ldquo;{r.text}&rdquo;</p>
                <span style={{ fontSize: '11px', color: '#5A5A7A' }}>{r.date}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNav active="profile" />
    </div>
  );
}
