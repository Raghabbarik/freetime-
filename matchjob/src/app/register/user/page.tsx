'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

const SKILLS_LIST = [
  'Communication', 'Customer Service', 'MS Office', 'Data Entry', 'Canva',
  'Photoshop', 'React', 'Python', 'Video Editing', 'Content Writing',
  'Teaching', 'Sales', 'Social Media', 'Cooking', 'Driving',
  'Photography', 'Event Management', 'Accounting', 'Translation', 'Design',
];

const AVAILABILITY = [
  'Morning (6AM–12PM)', 'Afternoon (12PM–6PM)', 'Evening (6PM–10PM)', 'Night (10PM–6AM)', 'Weekends Only', 'Full Day',
];

const CITIES = ['Bhubaneswar', 'Cuttack', 'Bangalore', 'Delhi', 'Mumbai', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata'];

const STEPS = [
  { title: 'Personal Info', icon: '👤' },
  { title: 'Your Skills', icon: '⚡' },
  { title: 'Location & Time', icon: '📍' },
  { title: 'Verification', icon: '🛡️' },
];

export default function UserRegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: '', phone: '', email: '', bio: '',
    college: '', course: '',
    skills: [] as string[],
    customSkill: '',
    city: '', location: '',
    availability: [] as string[],
    experience: '',
    idType: 'student',
    idUploaded: false,
    phone_verified: false,
  });

  const toggleSkill = (skill: string) => {
    setForm((f) => ({
      ...f,
      skills: f.skills.includes(skill)
        ? f.skills.filter((s) => s !== skill)
        : f.skills.length < 6 ? [...f.skills, skill] : f.skills,
    }));
  };

  const toggleAvailability = (av: string) => {
    setForm((f) => ({
      ...f,
      availability: f.availability.includes(av)
        ? f.availability.filter((a) => a !== av)
        : [...f.availability, av],
    }));
  };

  const nextStep = () => {
    if (step === 0 && !form.name) { toast.error('Enter your name'); return; }
    if (step === 1 && form.skills.length === 0) { toast.error('Add at least 1 skill'); return; }
    if (step === 2 && !form.city) { toast.error('Select your city'); return; }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 0));

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    toast.success('Profile created! Welcome to SkillSwipe 🎉');
    router.push('/swipe');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at top left, rgba(108,99,255,0.2) 0%, transparent 60%)', zIndex: 0 }} />

      {/* Header */}
      <header style={{ padding: '20px 24px', position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>← Back</button>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '14px', fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Skill<span style={{ color: '#6C63FF' }}>Swipe</span>
          </span>
        </div>
      </header>

      <main style={{ flex: 1, padding: '0 24px 40px', position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>

          {/* Progress */}
          <div style={{ marginBottom: '28px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div>
                <div style={{ fontSize: '11px', color: '#5A5A7A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>
                  Step {step + 1} of {STEPS.length}
                </div>
                <h2 className="heading-md">{STEPS[step].icon} {STEPS[step].title}</h2>
              </div>
              <div style={{ fontSize: '28px' }}>{STEPS[step].icon}</div>
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {STEPS.map((_, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1, height: 4, borderRadius: '4px',
                    background: i <= step
                      ? 'linear-gradient(90deg, #6C63FF, #9B8FFF)'
                      : 'var(--bg-elevated)',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Step Content */}
          <div className="glass" style={{ borderRadius: '24px', padding: '28px', marginBottom: '20px', animation: 'fadeIn 0.4s ease' }}>
            
            {step === 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Full Name *</label>
                  <input type="text" placeholder="Raghab Barik" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input-field" id="reg-name" />
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Phone Number *</label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <div style={{ padding: '14px', background: 'var(--bg-elevated)', borderRadius: '14px', border: '1.5px solid var(--border-subtle)', color: '#9B8FFF', fontWeight: 600 }}>🇮🇳 +91</div>
                    <input type="tel" maxLength={10} placeholder="10-digit number" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value.replace(/\D/g, '') }))} className="input-field" id="reg-phone" />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Email (optional)</label>
                  <input type="email" placeholder="you@gmail.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="input-field" id="reg-email" />
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>College / Institute</label>
                  <input type="text" placeholder="KIIT University" value={form.college} onChange={(e) => setForm((f) => ({ ...f, college: e.target.value }))} className="input-field" id="reg-college" />
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Short Bio</label>
                  <textarea placeholder="Tell employers about yourself..." value={form.bio} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} className="input-field" id="reg-bio" rows={3} />
                </div>
              </div>
            )}

            {step === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <p style={{ fontSize: '13px', color: '#9898B8' }}>Select up to 6 skills (selected: {form.skills.length}/6)</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {SKILLS_LIST.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      style={{
                        padding: '7px 14px', borderRadius: '100px', border: '1.5px solid', cursor: 'pointer',
                        fontSize: '13px', fontWeight: 500, transition: 'all 0.2s ease',
                        background: form.skills.includes(skill) ? 'rgba(108,99,255,0.2)' : 'transparent',
                        borderColor: form.skills.includes(skill) ? '#6C63FF' : 'var(--border-subtle)',
                        color: form.skills.includes(skill) ? '#9B8FFF' : '#9898B8',
                        transform: form.skills.includes(skill) ? 'scale(1.05)' : 'scale(1)',
                      }}
                    >
                      {form.skills.includes(skill) ? '✓ ' : ''}{skill}
                    </button>
                  ))}
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Add Custom Skill</label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input type="text" placeholder="e.g., Odissi Dance" value={form.customSkill} onChange={(e) => setForm((f) => ({ ...f, customSkill: e.target.value }))} className="input-field" id="reg-custom-skill" />
                    <button
                      className="btn-primary"
                      style={{ whiteSpace: 'nowrap', padding: '12px 16px' }}
                      onClick={() => {
                        if (form.customSkill && !form.skills.includes(form.customSkill) && form.skills.length < 6) {
                          setForm((f) => ({ ...f, skills: [...f.skills, f.customSkill], customSkill: '' }));
                        }
                      }}
                    >
                      + Add
                    </button>
                  </div>
                </div>
                {form.skills.length > 0 && (
                  <div>
                    <p style={{ fontSize: '12px', color: '#5A5A7A', marginBottom: '8px' }}>Selected:</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {form.skills.map((s) => (
                        <span key={s} className="chip" style={{ cursor: 'pointer' }} onClick={() => toggleSkill(s)}>
                          {s} ✕
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>City *</label>
                  <select value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} className="input-field" id="reg-city">
                    <option value="">Select City</option>
                    {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Area / Locality</label>
                  <input type="text" placeholder="e.g., Patia, Saheed Nagar" value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} className="input-field" id="reg-location" />
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Availability (select all that apply)</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {AVAILABILITY.map((av) => (
                      <label
                        key={av}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '12px',
                          padding: '12px 16px', borderRadius: '14px', cursor: 'pointer',
                          background: form.availability.includes(av) ? 'rgba(108,99,255,0.1)' : 'var(--bg-elevated)',
                          border: '1.5px solid',
                          borderColor: form.availability.includes(av) ? '#6C63FF' : 'var(--border-subtle)',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <input type="checkbox" checked={form.availability.includes(av)} onChange={() => toggleAvailability(av)} style={{ display: 'none' }} />
                        <div style={{
                          width: 20, height: 20, borderRadius: '6px', border: '2px solid',
                          borderColor: form.availability.includes(av) ? '#6C63FF' : '#5A5A7A',
                          background: form.availability.includes(av) ? '#6C63FF' : 'transparent',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '12px', flexShrink: 0, transition: 'all 0.2s ease',
                        }}>
                          {form.availability.includes(av) && '✓'}
                        </div>
                        <span style={{ fontSize: '14px', color: form.availability.includes(av) ? '#9B8FFF' : '#9898B8', fontWeight: form.availability.includes(av) ? 600 : 400 }}>
                          {av}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="red-flag-banner" style={{ marginBottom: '4px' }}>
                  <span style={{ fontSize: '20px', flexShrink: 0 }}>🛡️</span>
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: '#FF9F43', marginBottom: '2px' }}>Why Verify?</p>
                    <p style={{ fontSize: '12px', color: '#9898B8', lineHeight: 1.5 }}>
                      Verified profiles get 3x more job matches. Employers trust verified candidates more.
                    </p>
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>ID Type</label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {[
                      { value: 'student', label: '🎓 Student ID' },
                      { value: 'aadhaar', label: '🪪 Aadhaar' },
                      { value: 'pan', label: '💳 PAN Card' },
                    ].map((id) => (
                      <button
                        key={id.value}
                        onClick={() => setForm((f) => ({ ...f, idType: id.value }))}
                        style={{
                          flex: 1, padding: '10px 8px', border: '1.5px solid', borderRadius: '12px', cursor: 'pointer',
                          fontSize: '12px', fontWeight: 600, transition: 'all 0.2s ease',
                          background: form.idType === id.value ? 'rgba(108,99,255,0.15)' : 'transparent',
                          borderColor: form.idType === id.value ? '#6C63FF' : 'var(--border-subtle)',
                          color: form.idType === id.value ? '#9B8FFF' : '#9898B8',
                        }}
                      >
                        {id.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Upload zone */}
                <div
                  onClick={() => { setForm((f) => ({ ...f, idUploaded: true })); toast.success('ID uploaded! ✅'); }}
                  style={{
                    border: '2px dashed', borderColor: form.idUploaded ? '#6BCB77' : 'var(--border-subtle)',
                    borderRadius: '16px', padding: '32px', textAlign: 'center', cursor: 'pointer',
                    background: form.idUploaded ? 'rgba(107,203,119,0.05)' : 'var(--bg-elevated)',
                    transition: 'all 0.3s ease',
                  }}
                  id="id-upload-zone"
                >
                  <div style={{ fontSize: '32px', marginBottom: '8px' }}>{form.idUploaded ? '✅' : '📤'}</div>
                  <p style={{ fontSize: '14px', fontWeight: 600, color: form.idUploaded ? '#6BCB77' : '#9898B8' }}>
                    {form.idUploaded ? 'ID Uploaded Successfully!' : 'Tap to upload your ID'}
                  </p>
                  <p style={{ fontSize: '12px', color: '#5A5A7A', marginTop: '4px' }}>JPG, PNG or PDF up to 5MB</p>
                </div>

                {/* Selfie */}
                <div
                  style={{
                    border: '2px dashed var(--border-subtle)', borderRadius: '16px', padding: '24px',
                    textAlign: 'center', cursor: 'pointer', background: 'var(--bg-elevated)',
                  }}
                  id="selfie-upload-zone"
                  onClick={() => toast.success('Selfie captured! ✅')}
                >
                  <div style={{ fontSize: '28px', marginBottom: '6px' }}>🤳</div>
                  <p style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8' }}>Take Selfie for Verification</p>
                  <p style={{ fontSize: '11px', color: '#5A5A7A', marginTop: '4px' }}>Ensures your ID matches your face</p>
                </div>

                {/* Verification status */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {[
                    { label: 'Phone Verified', done: !!form.phone },
                    { label: 'ID Uploaded', done: form.idUploaded },
                    { label: 'Profile Complete', done: !!form.name && form.skills.length > 0 },
                  ].map((v) => (
                    <div key={v.label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{
                        width: 22, height: 22, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: v.done ? 'rgba(107,203,119,0.2)' : 'var(--bg-elevated)',
                        border: '1.5px solid', borderColor: v.done ? '#6BCB77' : 'var(--border-subtle)',
                        fontSize: '12px', flexShrink: 0,
                      }}>
                        {v.done ? '✓' : ''}
                      </div>
                      <span style={{ fontSize: '13px', color: v.done ? '#6BCB77' : '#9898B8' }}>{v.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Navigation buttons */}
          <div style={{ display: 'flex', gap: '12px' }}>
            {step > 0 && (
              <button className="btn-secondary" onClick={prevStep} style={{ flex: 1 }}>← Back</button>
            )}
            {step < STEPS.length - 1 ? (
              <button className="btn-primary" onClick={nextStep} style={{ flex: 1 }}>
                Continue →
              </button>
            ) : (
              <button className="btn-primary" onClick={handleSubmit} disabled={loading} style={{ flex: 1, opacity: loading ? 0.7 : 1 }} id="btn-create-profile">
                {loading ? '⏳ Creating Profile...' : '🚀 Start Swiping!'}
              </button>
            )}
          </div>

          <p style={{ textAlign: 'center', marginTop: '16px', color: '#5A5A7A', fontSize: '13px' }}>
            Already have an account?{' '}
            <Link href="/login" style={{ color: '#9B8FFF', fontWeight: 600, textDecoration: 'none' }}>Log in</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
