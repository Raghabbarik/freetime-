'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Props {
  jobTitle: string;
  vendorName: string;
  isVendor?: boolean;
  onChat: () => void;
  onClose: () => void;
}

const CONFETTI_COLORS = ['#6C63FF', '#FF6B6B', '#FFD93D', '#6BCB77', '#FF9F43', '#9B8FFF'];

export default function MatchPopup({ jobTitle, vendorName, isVendor, onChat, onClose }: Props) {
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; color: string; delay: number; size: number }>>([]);

  useEffect(() => {
    const pieces = Array.from({ length: 24 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      delay: Math.random() * 0.5,
      size: Math.random() * 8 + 4,
    }));
    setConfetti(pieces);
  }, []);

  return (
    <div className="match-overlay" onClick={onClose}>
      {/* Confetti */}
      {confetti.map((c) => (
        <div
          key={c.id}
          style={{
            position: 'absolute',
            left: `${c.x}%`,
            top: '-20px',
            width: c.size,
            height: c.size,
            background: c.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            animation: `confetti-fall ${1.5 + Math.random()}s ${c.delay}s ease-in forwards`,
            opacity: 0.9,
          }}
        />
      ))}

      {/* Popup card */}
      <div
        className="glass"
        style={{
          borderRadius: '28px', padding: '40px 32px',
          maxWidth: '320px', width: '90%',
          textAlign: 'center',
          animation: 'matchPop 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
          position: 'relative', zIndex: 1000,
          border: '1px solid rgba(108,99,255,0.4)',
          boxShadow: '0 20px 80px rgba(108,99,255,0.3), 0 0 0 1px rgba(255,255,255,0.05)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hearts */}
        <div style={{ fontSize: '56px', marginBottom: '12px', lineHeight: 1, animation: 'heartBeat 1.2s ease-in-out infinite' }}>
          💚
        </div>

        <h2 style={{
          fontFamily: 'Plus Jakarta Sans, sans-serif',
          fontSize: '28px', fontWeight: 900, marginBottom: '8px',
          background: 'linear-gradient(135deg, #6C63FF, #9B8FFF)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          It&apos;s a Match!
        </h2>

        <p style={{ color: '#9898B8', fontSize: '14px', lineHeight: 1.6, marginBottom: '24px' }}>
          {isVendor
            ? `You and ${vendorName} are both interested!`
            : `You and ${vendorName} liked each other for ${jobTitle}!`}
          <br />
          <span style={{ color: '#6BCB77', fontWeight: 600 }}>Chat is now unlocked 🎉</span>
        </p>

        {/* Avatar pair */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0', marginBottom: '28px' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg, #6C63FF, #9B8FFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', border: '3px solid var(--bg-card)', position: 'relative', zIndex: 2 }}>
            👤
          </div>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #6BCB77, #4D9FE0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', margin: '0 -8px', zIndex: 3, border: '2px solid var(--bg-card)', animation: 'heartBeat 1s ease infinite' }}>
            💚
          </div>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg, #FF6B6B, #FF8E53)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', border: '3px solid var(--bg-card)', position: 'relative', zIndex: 2 }}>
            🏢
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button
            className="btn-primary"
            onClick={onChat}
            style={{ width: '100%', fontSize: '16px', padding: '16px' }}
            id="btn-start-chat"
          >
            💬 Start Chat
          </button>
          <button
            style={{ background: 'none', border: 'none', color: '#5A5A7A', cursor: 'pointer', fontSize: '14px', padding: '8px' }}
            onClick={onClose}
            id="btn-keep-swiping"
          >
            Keep Swiping →
          </button>
        </div>
      </div>
    </div>
  );
}
