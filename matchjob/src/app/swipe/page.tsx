'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { MOCK_JOBS, type Job } from '@/lib/store';
import MatchPopup from '@/components/MatchPopup';
import BottomNav from '@/components/BottomNav';

const AVATAR_COLORS = ['#6C63FF', '#FF6B6B', '#6BCB77', '#FFD93D', '#FF9F43', '#4D9FE0'];
const JOB_CATEGORY_EMOJI: Record<string, string> = {
  'Hospitality': '☕', 'Digital Marketing': '📱', 'Education': '📚',
  'Delivery': '🛵', 'Design': '🎨', 'Tech': '💻', 'Default': '💼',
};

export default function SwipePage() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([...MOCK_JOBS]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [dragY, setDragY] = useState(0);
  const [swipeDir, setSwipeDir] = useState<'left' | 'right' | null>(null);
  const [isFlying, setIsFlying] = useState(false);
  const [showMatch, setShowMatch] = useState(false);
  const [matchJob, setMatchJob] = useState<Job | null>(null);
  const [likedJobs, setLikedJobs] = useState<string[]>([]);

  const cardRef = useRef<HTMLDivElement>(null);
  const startPos = useRef({ x: 0, y: 0 });

  const currentJob = jobs[currentIdx];
  const nextJob = jobs[currentIdx + 1];
  const hasMore = currentIdx < jobs.length;

  const triggerSwipe = useCallback((direction: 'left' | 'right') => {
    if (isFlying) return;
    setSwipeDir(direction);
    setIsFlying(true);

    if (direction === 'right') {
      setLikedJobs((prev) => [...prev, jobs[currentIdx]?.id]);
      // Simulate 30% match rate
      if (Math.random() < 0.3) {
        setTimeout(() => {
          setMatchJob(jobs[currentIdx]);
          setShowMatch(true);
        }, 400);
      } else {
        toast.success('💚 Interested! Waiting for employer to match.', { duration: 2000 });
      }
    } else {
      toast('Skipped', { icon: '👈', duration: 1500 });
    }

    setTimeout(() => {
      setCurrentIdx((i) => i + 1);
      setDragX(0);
      setDragY(0);
      setSwipeDir(null);
      setIsFlying(false);
    }, 450);
  }, [isFlying, jobs, currentIdx]);

  // Mouse/Touch handlers
  const onPointerDown = (e: React.PointerEvent) => {
    if (isFlying) return;
    startPos.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging || isFlying) return;
    const dx = e.clientX - startPos.current.x;
    const dy = e.clientY - startPos.current.y;
    setDragX(dx);
    setDragY(dy);
  };

  const onPointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const threshold = 100;
    if (dragX > threshold) {
      triggerSwipe('right');
    } else if (dragX < -threshold) {
      triggerSwipe('left');
    } else {
      setDragX(0);
      setDragY(0);
    }
  };

  const rotation = dragX / 15;
  const likeOpacity = Math.min(Math.max(dragX / 80, 0), 1);
  const nopeOpacity = Math.min(Math.max(-dragX / 80, 0), 1);

  const getCardTransform = () => {
    if (isFlying && swipeDir === 'right') return 'translateX(130%) rotate(30deg)';
    if (isFlying && swipeDir === 'left') return 'translateX(-130%) rotate(-30deg)';
    if (isDragging) return `translateX(${dragX}px) translateY(${dragY * 0.3}px) rotate(${rotation}deg)`;
    return 'translateX(0) rotate(0deg)';
  };

  const emoji = JOB_CATEGORY_EMOJI[currentJob?.category] || JOB_CATEGORY_EMOJI['Default'];
  const avatarColor = AVATAR_COLORS[(currentIdx) % AVATAR_COLORS.length];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-base)', paddingBottom: '80px' }}>

      {/* Header */}
      <header style={{ padding: '16px 20px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
            <span style={{ fontSize: '16px' }}>📍</span>
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#9898B8' }}>Bhubaneswar</span>
          </div>
          <span style={{ fontSize: '18px', fontWeight: 800, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Skill<span style={{ color: '#6C63FF' }}>Swipe</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <Link href="/profile" id="nav-profile-icon">
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #6C63FF, #9B8FFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', cursor: 'pointer', boxShadow: '0 2px 12px rgba(108,99,255,0.3)' }}>
              👤
            </div>
          </Link>
        </div>
      </header>

      {/* Stats bar */}
      <div style={{ padding: '0 20px 12px' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div className="chip">💼 {jobs.length - currentIdx} jobs nearby</div>
          <div className="chip chip-success">✅ {likedJobs.length} liked</div>
        </div>
      </div>

      {/* Card stack area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 20px', position: 'relative' }}>
        
        {!hasMore ? (
          // Empty state
          <div style={{ textAlign: 'center', padding: '40px 20px', animation: 'popIn 0.5s ease' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎉</div>
            <h2 className="heading-lg" style={{ marginBottom: '8px' }}>You&apos;ve seen all jobs!</h2>
            <p style={{ color: '#9898B8', fontSize: '14px', marginBottom: '28px', lineHeight: 1.6 }}>
              You&apos;ve liked {likedJobs.length} jobs. Check your matches to start chatting!
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '260px', margin: '0 auto' }}>
              <Link href="/matches" style={{ textDecoration: 'none' }}>
                <button className="btn-primary" style={{ width: '100%' }} id="btn-see-matches">See My Matches 💬</button>
              </Link>
              <button className="btn-secondary" onClick={() => { setCurrentIdx(0); setLikedJobs([]); }} style={{ width: '100%' }}>
                🔄 Refresh Jobs
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Background card (next job) */}
            {nextJob && (
              <div style={{
                position: 'absolute', width: '100%', maxWidth: '380px',
                height: 560, borderRadius: '28px', overflow: 'hidden',
                transform: 'scale(0.94) translateY(16px)',
                transition: 'transform 0.3s ease',
                boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
              }}>
                <div style={{
                  width: '100%', height: '100%',
                  background: `linear-gradient(135deg, ${AVATAR_COLORS[(currentIdx + 1) % AVATAR_COLORS.length]}22, var(--bg-card))`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ fontSize: '60px', opacity: 0.3 }}>
                    {JOB_CATEGORY_EMOJI[nextJob.category] || '💼'}
                  </span>
                </div>
              </div>
            )}

            {/* Main swipe card */}
            <div
              ref={cardRef}
              className={`swipe-card ${dragX > 40 ? 'show-like' : ''} ${dragX < -40 ? 'show-nope' : ''}`}
              style={{
                transform: getCardTransform(),
                transition: isDragging ? 'none' : isFlying ? 'transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                cursor: isDragging ? 'grabbing' : 'grab',
                background: `linear-gradient(160deg, ${avatarColor}22 0%, var(--bg-card) 100%)`,
                border: `1px solid ${avatarColor}33`,
              }}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              id="swipe-card-main"
            >
              {/* Like / Nope overlays */}
              <div className="like-indicator" style={{ opacity: likeOpacity }}>LIKE ✓</div>
              <div className="nope-indicator" style={{ opacity: nopeOpacity }}>SKIP ✕</div>

              {/* Red flag warning */}
              {currentJob?.hasRedFlag && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, background: 'rgba(255,107,107,0.9)', padding: '10px 16px', zIndex: 5, display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span>🚩</span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: 'white' }}>
                    AI Warning: {currentJob.redFlagReason || 'Suspicious job listing'}
                  </span>
                </div>
              )}

              {/* Category illustration */}
              <div style={{
                height: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: `radial-gradient(circle at center, ${avatarColor}33 0%, transparent 70%)`,
                position: 'relative',
              }}>
                <div style={{ fontSize: '80px', lineHeight: 1, animation: 'float 4s ease-in-out infinite' }}>{emoji}</div>
                
                {/* Trust score badge */}
                <div style={{
                  position: 'absolute', top: 16, right: 16,
                  background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
                  borderRadius: '100px', padding: '4px 12px',
                  display: 'flex', alignItems: 'center', gap: '4px',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}>
                  <span style={{ fontSize: '12px' }}>⭐</span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#FFD93D' }}>{currentJob?.trustScore}</span>
                </div>

                {/* Verified badge */}
                {currentJob?.isVerified && (
                  <div style={{
                    position: 'absolute', top: 16, left: 16,
                    background: 'rgba(107,203,119,0.9)', backdropFilter: 'blur(8px)',
                    borderRadius: '100px', padding: '4px 10px',
                    display: 'flex', alignItems: 'center', gap: '4px',
                  }}>
                    <span style={{ fontSize: '10px' }}>✅</span>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: 'white' }}>Verified</span>
                  </div>
                )}
              </div>

              {/* Overlay gradient + content */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 60%, transparent 100%)',
                padding: '24px 20px 20px',
                borderRadius: '0 0 28px 28px',
              }}>
                {/* Vendor name */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <div style={{ width: 32, height: 32, borderRadius: '10px', background: `${avatarColor}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', border: `1px solid ${avatarColor}66` }}>
                    {currentJob?.vendorName?.[0] || '🏢'}
                  </div>
                  <span style={{ fontSize: '13px', color: '#9898B8', fontWeight: 500 }}>{currentJob?.vendorName}</span>
                </div>

                {/* Job title */}
                <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#F0F0FF', marginBottom: '4px', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  {currentJob?.title}
                </h2>

                {/* Salary + distance */}
                <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', alignItems: 'center' }}>
                  <span style={{ fontSize: '18px', fontWeight: 800, color: '#6BCB77' }}>
                    ₹{currentJob?.salary}
                    <span style={{ fontSize: '13px', fontWeight: 500, color: '#9898B8' }}>/{currentJob?.salaryPeriod}</span>
                  </span>
                  <span style={{ color: '#5A5A7A', fontSize: '13px' }}>•</span>
                  <span style={{ fontSize: '13px', color: '#9898B8' }}>⏱ {currentJob?.hours}</span>
                  <span style={{ color: '#5A5A7A', fontSize: '13px' }}>•</span>
                  <span style={{ fontSize: '13px', color: '#9898B8' }}>📍 {currentJob?.distance}km</span>
                </div>

                {/* Skills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                  {currentJob?.skills?.slice(0, 3).map((skill) => (
                    <span key={skill} className="chip" style={{ fontSize: '11px', padding: '3px 10px' }}>{skill}</span>
                  ))}
                  <span className="chip chip-warning" style={{ fontSize: '11px', padding: '3px 10px' }}>
                    🕐 {currentJob?.shift}
                  </span>
                </div>

                {/* Location */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '12px' }}>📍</span>
                  <span style={{ fontSize: '12px', color: '#5A5A7A' }}>{currentJob?.location}, {currentJob?.city}</span>
                  <span style={{ color: '#5A5A7A', fontSize: '12px' }}>•</span>
                  <span style={{ fontSize: '12px', color: '#5A5A7A' }}>👤 {currentJob?.applicants} applied</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Action buttons */}
      {hasMore && (
        <div style={{ padding: '16px 20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
          <button
            className="btn-icon btn-icon-skip"
            onClick={() => triggerSwipe('left')}
            style={{ width: 64, height: 64 }}
            id="btn-skip"
            title="Skip"
          >
            <span style={{ fontSize: '24px' }}>✕</span>
          </button>

          <button
            className="btn-icon btn-icon-super"
            style={{ width: 52, height: 52 }}
            onClick={() => { toast.success('⭐ Super Liked!'); triggerSwipe('right'); }}
            id="btn-super-like"
            title="Super Like"
          >
            <span style={{ fontSize: '20px' }}>⭐</span>
          </button>

          <button
            className="btn-icon btn-icon-like"
            onClick={() => triggerSwipe('right')}
            style={{ width: 64, height: 64 }}
            id="btn-like"
            title="Like"
          >
            <span style={{ fontSize: '24px' }}>✓</span>
          </button>
        </div>
      )}

      {/* Match Popup */}
      {showMatch && matchJob && (
        <MatchPopup
          jobTitle={matchJob.title}
          vendorName={matchJob.vendorName}
          onChat={() => { setShowMatch(false); router.push('/matches'); }}
          onClose={() => setShowMatch(false)}
        />
      )}

      <BottomNav active="swipe" />
    </div>
  );
}
