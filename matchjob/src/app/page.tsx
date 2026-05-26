'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const TAGLINES = [
  'Find trusted part-time jobs nearby',
  'Verified employers. Zero scams.',
  'Swipe right on your career.',
];

export default function LandingPage() {
  const [taglineIdx, setTaglineIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setTaglineIdx((i) => (i + 1) % TAGLINES.length);
        setVisible(true);
      }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      
      {/* Animated background blobs */}
      <div style={{
        position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0,
      }}>
        <div style={{
          position: 'absolute', top: '-20%', left: '-10%',
          width: '500px', height: '500px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(108,99,255,0.25) 0%, transparent 70%)',
          animation: 'float 6s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute', bottom: '-10%', right: '-10%',
          width: '400px', height: '400px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,107,107,0.2) 0%, transparent 70%)',
          animation: 'float 8s ease-in-out infinite reverse',
        }} />
        <div style={{
          position: 'absolute', top: '40%', right: '5%',
          width: '200px', height: '200px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,217,61,0.1) 0%, transparent 70%)',
          animation: 'float 5s ease-in-out infinite',
        }} />
      </div>

      {/* Header */}
      <header style={{ padding: '24px 24px 0', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 40, height: 40, borderRadius: '12px',
            background: 'linear-gradient(135deg, #6C63FF, #FF6B6B)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '20px', boxShadow: '0 4px 20px rgba(108,99,255,0.4)',
          }}>⚡</div>
          <span style={{ fontSize: '20px', fontWeight: 800, fontFamily: 'Plus Jakarta Sans, sans-serif', letterSpacing: '-0.3px' }}>
            Skill<span style={{ color: '#6C63FF' }}>Swipe</span>
          </span>
        </div>
      </header>

      {/* Hero */}
      <main style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '40px 24px', position: 'relative', zIndex: 1,
        textAlign: 'center',
      }}>

        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          background: 'rgba(108,99,255,0.15)', border: '1px solid rgba(108,99,255,0.3)',
          borderRadius: '100px', padding: '6px 16px', marginBottom: '28px',
          fontSize: '12px', fontWeight: 600, color: '#9B8FFF',
          letterSpacing: '0.5px', textTransform: 'uppercase',
          animation: 'fadeIn 0.6s ease',
        }}>
          <span style={{ fontSize: '14px' }}>🛡️</span>
          Anti-Scam Verified Platform
        </div>

        {/* Logo icon */}
        <div style={{
          width: 100, height: 100, borderRadius: '32px',
          background: 'linear-gradient(135deg, #6C63FF, #9B8FFF)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '48px', marginBottom: '32px',
          boxShadow: '0 20px 60px rgba(108,99,255,0.5)',
          animation: 'bounceIn 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        }}>
          ⚡
        </div>

        {/* Heading */}
        <h1 className="heading-xl" style={{ marginBottom: '16px', animation: 'slideUp 0.6s 0.2s both ease' }}>
          Part-Time Jobs,{' '}
          <span className="text-gradient">Zero Scams</span>
        </h1>

        {/* Animated tagline */}
        <p style={{
          fontSize: '17px', color: '#9898B8', lineHeight: 1.6,
          maxWidth: '320px', marginBottom: '48px',
          transition: 'opacity 0.4s ease',
          opacity: visible ? 1 : 0,
          animation: 'slideUp 0.6s 0.4s both ease',
        }}>
          {TAGLINES[taglineIdx]}
        </p>

        {/* Feature chips */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '8px',
          justifyContent: 'center', marginBottom: '48px',
          animation: 'slideUp 0.6s 0.5s both ease',
        }}>
          {[
            { icon: '👆', label: 'Swipe to Match' },
            { icon: '✅', label: 'Verified Employers' },
            { icon: '💬', label: 'Secure Chat' },
            { icon: '⭐', label: 'Trust Score' },
          ].map((f) => (
            <div key={f.label} className="chip" style={{ padding: '8px 14px', fontSize: '13px' }}>
              {f.icon} {f.label}
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex', flexDirection: 'column', gap: '12px',
          width: '100%', maxWidth: '320px',
          animation: 'slideUp 0.6s 0.6s both ease',
        }}>
          <Link href="/register/user" style={{ textDecoration: 'none' }}>
            <button className="btn-primary" style={{ width: '100%', fontSize: '16px', padding: '16px' }} id="cta-find-job">
              🔍 Find Part-Time Jobs
            </button>
          </Link>
          <Link href="/register/vendor" style={{ textDecoration: 'none' }}>
            <button className="btn-secondary" style={{ width: '100%', fontSize: '16px', padding: '16px' }} id="cta-hire">
              🏢 I'm an Employer
            </button>
          </Link>
        </div>

        {/* Already have account */}
        <p style={{ marginTop: '24px', color: '#5A5A7A', fontSize: '14px', animation: 'fadeIn 0.6s 0.8s both ease' }}>
          Already have an account?{' '}
          <Link href="/login" style={{ color: '#9B8FFF', fontWeight: 600, textDecoration: 'none' }}>
            Log in
          </Link>
        </p>
      </main>

      {/* Stats bar */}
      <section style={{
        padding: '20px 24px 40px',
        position: 'relative', zIndex: 1,
        animation: 'slideUp 0.6s 0.8s both ease',
      }}>
        <div className="glass" style={{ borderRadius: '20px', padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-around' }}>
            {[
              { value: '10K+', label: 'Students Hired' },
              { value: '500+', label: 'Verified Employers' },
              { value: '98%', label: 'Scam Free' },
            ].map((s) => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '22px', fontWeight: 800, color: '#9B8FFF', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  {s.value}
                </div>
                <div style={{ fontSize: '11px', color: '#5A5A7A', marginTop: '2px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
