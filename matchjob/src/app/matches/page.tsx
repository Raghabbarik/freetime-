'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { MOCK_MATCHES, type Match } from '@/lib/store';
import BottomNav from '@/components/BottomNav';

const MOCK_MESSAGES: Record<string, Array<{ id: string; text: string; senderId: string; timestamp: string }>> = {
  m1: [
    { id: '1', text: "Hi! I saw your profile and I'm interested in the Cafe Helper position. Can we schedule a call?", senderId: 'vendor', timestamp: '10:32 AM' },
    { id: '2', text: "Hi! Yes, I'd love to learn more about the role. What are the working hours?", senderId: 'user', timestamp: '10:35 AM' },
    { id: '3', text: "It's 4 hours, 8AM to 12PM. ₹500/day. You'll mostly handle customer service and coffee preparation.", senderId: 'vendor', timestamp: '10:38 AM' },
    { id: '4', text: "That sounds great! When can I start?", senderId: 'user', timestamp: '10:40 AM' },
    { id: '5', text: "Can you come for a trial this weekend? Saturday morning?", senderId: 'vendor', timestamp: '2m ago' },
  ],
  m2: [
    { id: '1', text: "Hi Raghab! We saw your profile. Can you share your portfolio?", senderId: 'vendor', timestamp: 'Yesterday' },
    { id: '2', text: "Sure! Here's my portfolio link: raghab.design", senderId: 'user', timestamp: 'Yesterday' },
    { id: '3', text: "Great work! We'll review and get back to you.", senderId: 'vendor', timestamp: '1h ago' },
  ],
};

export default function MatchesPage() {
  const [matches] = useState<Match[]>(MOCK_MATCHES);
  const [activeMatch, setActiveMatch] = useState<Match | null>(null);
  const [messages, setMessages] = useState<typeof MOCK_MESSAGES[string]>([]);
  const [newMsg, setNewMsg] = useState('');
  const [showReport, setShowReport] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeMatch) {
      setMessages(MOCK_MESSAGES[activeMatch.id] || []);
    }
  }, [activeMatch]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!newMsg.trim()) return;
    setMessages((prev) => [...prev, {
      id: Date.now().toString(),
      text: newMsg,
      senderId: 'user',
      timestamp: 'Just now',
    }]);
    setNewMsg('');
    // Simulate reply
    setTimeout(() => {
      setMessages((prev) => [...prev, {
        id: (Date.now() + 1).toString(),
        text: 'Got it! I\'ll confirm shortly. 👍',
        senderId: 'vendor',
        timestamp: 'Just now',
      }]);
    }, 2000);
  };

  if (activeMatch) {
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-base)' }}>
        {/* Chat header */}
        <header style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)', flexShrink: 0 }}>
          <button
            onClick={() => setActiveMatch(null)}
            style={{ background: 'none', border: 'none', color: '#9898B8', cursor: 'pointer', fontSize: '20px', padding: '4px' }}
            id="btn-back-matches"
          >
            ←
          </button>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #6C63FF, #9B8FFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>
            🏢
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '15px', color: '#F0F0FF' }}>{activeMatch.vendorName}</div>
            <div style={{ fontSize: '12px', color: '#6BCB77' }}>● Online · {activeMatch.jobTitle}</div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{ background: 'none', border: 'none', color: '#9898B8', cursor: 'pointer', fontSize: '18px' }} title="Call" id="btn-call">📞</button>
            <button
              onClick={() => setShowReport(true)}
              style={{ background: 'none', border: 'none', color: '#FF6B6B', cursor: 'pointer', fontSize: '18px' }}
              title="Report"
              id="btn-report"
            >
              🚩
            </button>
          </div>
        </header>

        {/* Anti-scam notice */}
        <div style={{ padding: '10px 16px', background: 'rgba(255,217,61,0.08)', borderBottom: '1px solid rgba(255,217,61,0.15)', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px' }}>🛡️</span>
          <span style={{ fontSize: '12px', color: '#FFD93D' }}>Never share personal bank details or pay money to employers. Report suspicious behaviour.</span>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 8px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Match date */}
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '11px', color: '#5A5A7A', background: 'var(--bg-elevated)', padding: '4px 12px', borderRadius: '100px' }}>
                💚 Matched · {activeMatch.createdAt?.slice(0, 10)}
              </span>
            </div>

            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{ display: 'flex', justifyContent: msg.senderId === 'user' ? 'flex-end' : 'flex-start', animation: 'fadeIn 0.3s ease' }}
              >
                {msg.senderId !== 'user' && (
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #FF6B6B, #FF8E53)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', marginRight: '8px', flexShrink: 0, alignSelf: 'flex-end' }}>
                    🏢
                  </div>
                )}
                <div>
                  <div className={`chat-bubble ${msg.senderId === 'user' ? 'chat-bubble-sent' : 'chat-bubble-received'}`}>
                    {msg.text}
                  </div>
                  <div style={{ fontSize: '10px', color: '#5A5A7A', marginTop: '4px', textAlign: msg.senderId === 'user' ? 'right' : 'left' }}>
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input */}
        <div style={{ padding: '12px 16px 20px', background: 'var(--bg-surface)', borderTop: '1px solid var(--border-subtle)', display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <input
              type="text"
              value={newMsg}
              onChange={(e) => setNewMsg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type a message..."
              className="input-field"
              style={{ paddingRight: '44px' }}
              id="chat-input"
            />
          </div>
          <button
            onClick={sendMessage}
            className="btn-primary"
            style={{ padding: '14px 18px', borderRadius: '14px', flexShrink: 0 }}
            id="btn-send-msg"
          >
            ➤
          </button>
        </div>

        {/* Report Modal */}
        {showReport && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 999, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: '20px' }}>
            <div className="glass" style={{ borderRadius: '24px', padding: '28px', width: '100%', maxWidth: '400px', animation: 'slideUp 0.3s ease' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px', color: '#FF6B6B' }}>🚩 Report Employer</h3>
              <p style={{ fontSize: '13px', color: '#9898B8', marginBottom: '20px', lineHeight: 1.6 }}>
                Protect other job seekers! Tell us what went wrong.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                {['Asking for money/deposit', 'Fake salary promise', 'Sharing personal info unsafely', 'Threatening or abusive', 'Not a real job', 'Other'].map((reason) => (
                  <button
                    key={reason}
                    style={{ padding: '12px 16px', background: 'var(--bg-elevated)', border: '1.5px solid var(--border-subtle)', borderRadius: '12px', color: '#9898B8', textAlign: 'left', cursor: 'pointer', fontSize: '14px', transition: 'all 0.2s ease' }}
                    onClick={() => { setShowReport(false); alert('Report submitted! Our team will review within 24 hours.'); }}
                  >
                    {reason}
                  </button>
                ))}
              </div>
              <button onClick={() => setShowReport(false)} className="btn-secondary" style={{ width: '100%' }}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingBottom: '80px' }}>
      {/* Header */}
      <header style={{ padding: '20px 20px 12px', borderBottom: '1px solid var(--border-subtle)' }}>
        <h1 className="heading-lg" style={{ marginBottom: '4px' }}>💬 Matches</h1>
        <p style={{ fontSize: '13px', color: '#9898B8' }}>{matches.length} active conversations</p>
      </header>

      {matches.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 24px' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>💤</div>
          <h2 className="heading-md" style={{ marginBottom: '8px', color: '#9898B8' }}>No matches yet</h2>
          <p style={{ color: '#5A5A7A', fontSize: '14px', marginBottom: '24px' }}>Start swiping to find job matches!</p>
          <Link href="/swipe" style={{ textDecoration: 'none' }}>
            <button className="btn-primary" id="btn-go-swipe">Start Swiping ⚡</button>
          </Link>
        </div>
      ) : (
        <div style={{ padding: '12px 0' }}>
          {/* New matches carousel */}
          <div style={{ padding: '0 16px 16px' }}>
            <p style={{ fontSize: '12px', fontWeight: 600, color: '#5A5A7A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
              New Matches ✨
            </p>
            <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '4px' }}>
              {matches.map((m, i) => (
                <div
                  key={m.id}
                  onClick={() => setActiveMatch(m)}
                  style={{ flexShrink: 0, textAlign: 'center', cursor: 'pointer' }}
                >
                  <div style={{ position: 'relative' }}>
                    <div style={{ width: 60, height: 60, borderRadius: '50%', background: `linear-gradient(135deg, ${['#6C63FF', '#FF6B6B', '#6BCB77'][i % 3]}, ${['#9B8FFF', '#FF8E53', '#4D9FE0'][i % 3]})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', border: '2px solid #6C63FF', margin: '0 auto 6px' }}>
                      🏢
                    </div>
                    {m.unreadCount > 0 && (
                      <div style={{ position: 'absolute', top: 0, right: 0, width: 18, height: 18, borderRadius: '50%', background: '#FF6B6B', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, color: 'white', border: '2px solid var(--bg-base)' }}>
                        {m.unreadCount}
                      </div>
                    )}
                  </div>
                  <p style={{ fontSize: '11px', color: '#9898B8', width: 60, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {m.vendorName.split(' ')[0]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ height: 1, background: 'var(--border-subtle)', margin: '0 16px 8px' }} />

          {/* Conversation list */}
          <p style={{ fontSize: '12px', fontWeight: 600, color: '#5A5A7A', textTransform: 'uppercase', letterSpacing: '1px', padding: '0 16px 12px' }}>
            Messages
          </p>
          {matches.map((match) => (
            <div
              key={match.id}
              onClick={() => setActiveMatch(match)}
              style={{ padding: '14px 16px', display: 'flex', gap: '12px', alignItems: 'center', cursor: 'pointer', borderRadius: '0', transition: 'background 0.2s ease' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-elevated)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              id={`match-${match.id}`}
            >
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg, #6C63FF, #9B8FFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>
                  🏢
                </div>
                <div className="status-online" style={{ position: 'absolute', bottom: 0, right: 0 }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3px' }}>
                  <span style={{ fontWeight: 700, fontSize: '15px', color: '#F0F0FF' }}>{match.vendorName}</span>
                  <span style={{ fontSize: '11px', color: '#5A5A7A' }}>{match.lastMessageTime}</span>
                </div>
                <div style={{ fontSize: '12px', color: '#5A5A7A', marginBottom: '2px' }}>💼 {match.jobTitle}</div>
                <p style={{ fontSize: '13px', color: match.unreadCount > 0 ? '#9898B8' : '#5A5A7A', fontWeight: match.unreadCount > 0 ? 500 : 400, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {match.lastMessage}
                </p>
              </div>
              {match.unreadCount > 0 && (
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#6C63FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: 'white', flexShrink: 0 }}>
                  {match.unreadCount}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <BottomNav active="matches" />
    </div>
  );
}
