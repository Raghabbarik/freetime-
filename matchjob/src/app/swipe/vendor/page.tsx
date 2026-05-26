'use client';

import { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { MOCK_CANDIDATES } from '@/lib/store';
import MatchPopup from '@/components/MatchPopup';
import BottomNav from '@/components/BottomNav';

const AVATAR_COLORS = ['#6C63FF', '#FF6B6B', '#6BCB77', '#FFD93D', '#FF9F43', '#4D9FE0'];

export default function VendorSwipePage() {
  const router = useRouter();
  const [candidates] = useState([...MOCK_CANDIDATES]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [dragY, setDragY] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right' | null>(null);
  const [isFlying, setIsFlying] = useState(false);
  const [showMatch, setShowMatch] = useState(false);
  const [hiredCount, setHiredCount] = useState(0);

  const startPos = useRef({ x: 0, y: 0 });

  const currentCandidate = candidates[currentIdx];
  const nextCandidate = candidates[currentIdx + 1];
  const hasMore = currentIdx < candidates.length;

  const triggerSwipe = useCallback((direction: 'left' | 'right') => {
    if (isFlying) return;
    setSwipeDir(direction);
    setIsFlying(true);

    if (direction === 'right') {
      setHiredCount((h) => h + 1);
      if (Math.random() < 0.5) {
        setTimeout(() => setShowMatch(true), 400);
      } else {
        toast.success('💚 Interested! Waiting for candidate to match back.', { duration: 2000 });
      }
    } else {
      toast('Passed', { icon: '👈', duration: 1200 });
    }

    setTimeout(() => {
      setCurrentIdx((i) => i + 1);
      setDragX(0); setDragY(0);
      setSwipeDir(null); setIsFlying(false);
    }, 450);
  }, [isFlying]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (isFlying) return;
    startPos.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging || isFlying) return;
    setDragX(e.clientX - startPos.current.x);
    setDragY(e.clientY - startPos.current.y);
  };
  const onPointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragX > 100) triggerSwipe('right');
    else if (dragX < -100) triggerSwipe('left');
    else { setDragX(0); setDragY(0); }
  };

  const rotation = dragX / 15;
  const likeOpacity = Math.min(Math.max(dragX / 80, 0), 1);
  const nopeOpacity = Math.min(Math.max(-dragX / 80, 0), 1);
  const avatarColor = AVATAR_COLORS[currentIdx % AVATAR_COLORS.length];

  const getCardTransform = () => {
    if (isFlying && swipeDir === 'right') return 'translateX(130%) rotate(30deg)';
    if (isFlying && swipeDir === 'left') return 'translateX(-130%) rotate(-30deg)';
    if (isDragging) return `translateX(${dragX}px) translateY(${dragY * 0.3}px) rotate(${rotation}deg)`;
    return 'translateX(0) rotate(0deg)';
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-base)', paddingBottom: '80px' }}>

      <header style={{ padding: '16px 20px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
            <span style={{ fontSize: '14px', color: '#FF6B6B', fontWeight: 600 }}>🏢 Employer Mode</span>
          </div>
          <span style={{ fontSize: '18px', fontWeight: 800, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Find <span style={{ color: '#FF6B6B' }}>Candidates</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Link href="/jobs/post">
            <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '13px', background: 'linear-gradient(135deg, #FF6B6B, #FF8E53)' }} id="btn-post-job">
              + Post Job
            </button>
          </Link>
        </div>
      </header>

      <div style={{ padding: '0 20px 12px' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div className="chip chip-danger">👥 {candidates.length - currentIdx} candidates nearby</div>
          <div className="chip chip-success">✅ {hiredCount} interested</div>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 20px', position: 'relative' }}>

        {!hasMore ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', animation: 'popIn 0.5s ease' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎉</div>
            <h2 className="heading-lg" style={{ marginBottom: '8px' }}>All candidates reviewed!</h2>
            <p style={{ color: '#9898B8', fontSize: '14px', marginBottom: '28px' }}>
              You&apos;re interested in {hiredCount} candidates. Check matches to chat.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '260px', margin: '0 auto' }}>
              <Link href="/matches" style={{ textDecoration: 'none' }}>
                <button className="btn-primary" style={{ width: '100%', background: 'linear-gradient(135deg, #FF6B6B, #FF8E53)' }}>See Matches 💬</button>
              </Link>
            </div>
          </div>
        ) : (
          <>
            {nextCandidate && (
              <div style={{ position: 'absolute', width: '100%', maxWidth: '380px', height: 560, borderRadius: '28px', overflow: 'hidden', transform: 'scale(0.94) translateY(16px)', transition: 'transform 0.3s ease', background: `linear-gradient(135deg, ${AVATAR_COLORS[(currentIdx + 1) % AVATAR_COLORS.length]}22, var(--bg-card))`, boxShadow: '0 10px 40px rgba(0,0,0,0.3)' }} />
            )}

            <div
              className={`swipe-card ${dragX > 40 ? 'show-like' : ''} ${dragX < -40 ? 'show-nope' : ''}`}
              style={{ transform: getCardTransform(), transition: isDragging ? 'none' : isFlying ? 'transform 0.45s cubic-bezier(0.25,0.46,0.45,0.94)' : 'transform 0.35s cubic-bezier(0.175,0.885,0.32,1.275)', cursor: isDragging ? 'grabbing' : 'grab', background: `linear-gradient(160deg, ${avatarColor}22 0%, var(--bg-card) 100%)`, border: `1px solid ${avatarColor}33` }}
              onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
              id="vendor-swipe-card"
            >
              <div className="like-indicator" style={{ opacity: likeOpacity }}>HIRE ✓</div>
              <div className="nope-indicator" style={{ opacity: nopeOpacity }}>PASS ✕</div>

              {/* Avatar */}
              <div style={{ height: '45%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: `radial-gradient(circle at center, ${avatarColor}33 0%, transparent 70%)`, position: 'relative' }}>
                <div style={{ width: 90, height: 90, borderRadius: '50%', background: `linear-gradient(135deg, ${avatarColor}, ${avatarColor}88)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', marginBottom: '8px', boxShadow: `0 8px 30px ${avatarColor}44`, border: '3px solid rgba(255,255,255,0.1)', animation: 'float 3s ease-in-out infinite' }}>
                  👤
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {currentCandidate.verifications.phone && <span className="chip chip-success" style={{ fontSize: '10px', padding: '2px 8px' }}>📱 Phone</span>}
                  {currentCandidate.verifications.studentId && <span className="chip chip-success" style={{ fontSize: '10px', padding: '2px 8px' }}>🎓 Student</span>}
                  {currentCandidate.verifications.aadhaar && <span className="chip chip-success" style={{ fontSize: '10px', padding: '2px 8px' }}>🪪 Aadhaar</span>}
                </div>
                <div style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', borderRadius: '100px', padding: '4px 12px', display: 'flex', alignItems: 'center', gap: '4px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <span style={{ fontSize: '12px' }}>⭐</span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#FFD93D' }}>{currentCandidate.rating}</span>
                </div>
                <div style={{ position: 'absolute', top: 16, left: 16, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', borderRadius: '100px', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <span style={{ fontSize: '11px' }}>🛡️</span>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#9B8FFF' }}>{currentCandidate.trustScore}</span>
                </div>
              </div>

              {/* Info */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 60%, transparent 100%)', padding: '24px 20px 20px', borderRadius: '0 0 28px 28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#F0F0FF', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{currentCandidate.name}</h2>
                  <span style={{ fontSize: '12px', color: '#5A5A7A' }}>•</span>
                  <span style={{ fontSize: '13px', color: '#9898B8' }}>{currentCandidate.experience}</span>
                </div>
                <p style={{ fontSize: '13px', color: '#9898B8', marginBottom: '2px' }}>🎓 {currentCandidate.college}</p>
                <p style={{ fontSize: '12px', color: '#5A5A7A', marginBottom: '10px' }}>📍 {currentCandidate.location} · {currentCandidate.distance}km · 🕐 {currentCandidate.availability}</p>
                <p style={{ fontSize: '13px', color: '#9898B8', marginBottom: '12px', lineHeight: 1.5, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                  {currentCandidate.bio}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {currentCandidate.skills.map((s) => <span key={s} className="chip" style={{ fontSize: '11px', padding: '3px 10px' }}>{s}</span>)}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Buttons */}
      {hasMore && (
        <div style={{ padding: '16px 20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
          <button className="btn-icon btn-icon-skip" onClick={() => triggerSwipe('left')} style={{ width: 64, height: 64 }} id="vendor-btn-pass"><span style={{ fontSize: '24px' }}>✕</span></button>
          <button className="btn-icon btn-icon-super" style={{ width: 52, height: 52 }} onClick={() => { toast.success('⭐ Super Interested!'); triggerSwipe('right'); }} id="vendor-btn-super"><span style={{ fontSize: '20px' }}>⭐</span></button>
          <button className="btn-icon btn-icon-like" onClick={() => triggerSwipe('right')} style={{ width: 64, height: 64 }} id="vendor-btn-hire"><span style={{ fontSize: '24px' }}>✓</span></button>
        </div>
      )}

      {showMatch && (
        <MatchPopup
          jobTitle="your job posting"
          vendorName={currentCandidate?.name || ''}
          isVendor
          onChat={() => { setShowMatch(false); router.push('/matches'); }}
          onClose={() => setShowMatch(false)}
        />
      )}

      <BottomNav active="swipe" isVendor />
    </div>
  );
}
