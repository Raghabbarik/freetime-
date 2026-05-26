'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

type LoginMethod = 'phone' | 'email';

export default function LoginPage() {
  const router = useRouter();
  const [method, setMethod] = useState<LoginMethod>('phone');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<'user' | 'vendor'>('user');

  const handleSendOTP = async () => {
    if (!phone || phone.length < 10) {
      toast.error('Enter a valid 10-digit phone number');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setOtpSent(true);
    toast.success('OTP sent to +91 ' + phone);
  };

  const handleVerifyOTP = async () => {
    if (!otp || otp.length < 6) {
      toast.error('Enter the 6-digit OTP');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    toast.success('Logged in successfully! 🎉');
    router.push(role === 'vendor' ? '/swipe/vendor' : '/swipe');
  };

  const handleEmailLogin = async () => {
    if (!email || !password) {
      toast.error('Fill in all fields');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    toast.success('Logged in successfully! 🎉');
    router.push(role === 'vendor' ? '/swipe/vendor' : '/swipe');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>

      {/* Background */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at top, rgba(108,99,255,0.2) 0%, transparent 60%), var(--bg-base)', zIndex: 0 }} />

      {/* Back button */}
      <div style={{ padding: '20px 24px 0', position: 'relative', zIndex: 1 }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            ← Back
          </button>
        </Link>
      </div>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', position: 'relative', zIndex: 1 }}>
        
        <div style={{ width: '100%', maxWidth: '380px', animation: 'slideUp 0.5s ease' }}>
          
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{ fontSize: '36px', marginBottom: '8px' }}>⚡</div>
            <h1 className="heading-lg" style={{ marginBottom: '6px' }}>Welcome back</h1>
            <p style={{ color: '#9898B8', fontSize: '14px' }}>Log in to SkillSwipe</p>
          </div>

          {/* Role toggle */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', background: 'var(--bg-elevated)', borderRadius: '16px', padding: '4px' }}>
            {(['user', 'vendor'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                style={{
                  flex: 1, padding: '10px', border: 'none', borderRadius: '12px', cursor: 'pointer',
                  fontSize: '14px', fontWeight: 600, transition: 'all 0.3s ease',
                  background: role === r ? 'linear-gradient(135deg, #6C63FF, #9B8FFF)' : 'transparent',
                  color: role === r ? 'white' : '#9898B8',
                  boxShadow: role === r ? '0 4px 16px rgba(108,99,255,0.3)' : 'none',
                }}
              >
                {r === 'user' ? '👤 Worker' : '🏢 Employer'}
              </button>
            ))}
          </div>

          {/* Login method toggle */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
            {(['phone', 'email'] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMethod(m); setOtpSent(false); }}
                style={{
                  flex: 1, padding: '10px', border: '1.5px solid', borderRadius: '12px', cursor: 'pointer',
                  fontSize: '13px', fontWeight: 600, transition: 'all 0.3s ease',
                  borderColor: method === m ? '#6C63FF' : 'var(--border-subtle)',
                  background: method === m ? 'rgba(108,99,255,0.1)' : 'transparent',
                  color: method === m ? '#9B8FFF' : '#9898B8',
                }}
              >
                {m === 'phone' ? '📱 OTP Login' : '📧 Email Login'}
              </button>
            ))}
          </div>

          {/* Form */}
          <div className="glass" style={{ borderRadius: '24px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {method === 'phone' ? (
              <>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>
                    Phone Number
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <div style={{ padding: '14px 14px', background: 'var(--bg-elevated)', borderRadius: '14px', border: '1.5px solid var(--border-subtle)', fontSize: '15px', color: '#9B8FFF', fontWeight: 600, whiteSpace: 'nowrap' }}>
                      🇮🇳 +91
                    </div>
                    <input
                      type="tel"
                      maxLength={10}
                      placeholder="10-digit number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      className="input-field"
                      id="login-phone"
                    />
                  </div>
                </div>

                {!otpSent ? (
                  <button
                    className="btn-primary"
                    onClick={handleSendOTP}
                    disabled={loading}
                    id="btn-send-otp"
                    style={{ width: '100%', opacity: loading ? 0.7 : 1 }}
                  >
                    {loading ? '⏳ Sending OTP...' : 'Send OTP'}
                  </button>
                ) : (
                  <>
                    <div>
                      <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>
                        Enter OTP
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        placeholder="6-digit OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                        className="input-field"
                        id="login-otp"
                        style={{ textAlign: 'center', fontSize: '20px', letterSpacing: '8px', fontWeight: 700 }}
                      />
                      <p style={{ fontSize: '12px', color: '#5A5A7A', marginTop: '8px', textAlign: 'center' }}>
                        Didn&apos;t receive?{' '}
                        <span style={{ color: '#9B8FFF', cursor: 'pointer' }} onClick={handleSendOTP}>
                          Resend OTP
                        </span>
                      </p>
                    </div>
                    <button
                      className="btn-primary"
                      onClick={handleVerifyOTP}
                      disabled={loading}
                      id="btn-verify-otp"
                      style={{ width: '100%', opacity: loading ? 0.7 : 1 }}
                    >
                      {loading ? '⏳ Verifying...' : 'Verify & Login ✓'}
                    </button>
                  </>
                )}
              </>
            ) : (
              <>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Email Address</label>
                  <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" id="login-email" />
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Password</label>
                  <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" id="login-password" />
                </div>
                <p style={{ fontSize: '12px', textAlign: 'right', color: '#9B8FFF', cursor: 'pointer' }}>Forgot password?</p>
                <button className="btn-primary" onClick={handleEmailLogin} disabled={loading} id="btn-email-login" style={{ width: '100%', opacity: loading ? 0.7 : 1 }}>
                  {loading ? '⏳ Logging in...' : 'Log In'}
                </button>
              </>
            )}
          </div>

          {/* Register link */}
          <p style={{ textAlign: 'center', marginTop: '24px', color: '#5A5A7A', fontSize: '14px' }}>
            New to SkillSwipe?{' '}
            <Link href={role === 'vendor' ? '/register/vendor' : '/register/user'} style={{ color: '#9B8FFF', fontWeight: 600, textDecoration: 'none' }}>
              Create Account
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
