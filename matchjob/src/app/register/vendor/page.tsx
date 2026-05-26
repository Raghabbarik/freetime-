'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

const CATEGORIES = [
  'Food & Cafe', 'Retail / Shop', 'Education / Tuition', 'Tech / Startup',
  'Delivery / Logistics', 'Event Management', 'Healthcare', 'Media & Design',
  'Finance / Accounts', 'Others',
];

const CITIES = ['Bhubaneswar', 'Cuttack', 'Bangalore', 'Delhi', 'Mumbai', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata'];

const STEPS = [
  { title: 'Business Info', icon: '🏢' },
  { title: 'Verification', icon: '🛡️' },
  { title: 'Post First Job', icon: '💼' },
  { title: 'Review', icon: '✅' },
];

export default function VendorRegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    businessName: '', ownerName: '', phone: '', email: '',
    category: '', description: '', city: '', address: '',
    gstUploaded: false, licenseUploaded: false,
    jobTitle: '', jobDesc: '', salary: '', salaryPeriod: 'day',
    hours: '', shift: '', skills: '',
  });

  const nextStep = () => {
    if (step === 0 && (!form.businessName || !form.ownerName)) { toast.error('Fill in required fields'); return; }
    if (step === 0 && !form.category) { toast.error('Select a business category'); return; }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const prevStep = () => setStep((s) => Math.max(s - 1, 0));

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    toast.success('Business account created! 🎉');
    router.push('/swipe/vendor');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at bottom right, rgba(255,107,107,0.15) 0%, transparent 60%)', zIndex: 0 }} />

      <header style={{ padding: '20px 24px', position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>← Back</button>
        </Link>
        <span style={{ fontSize: '14px', fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
          Skill<span style={{ color: '#6C63FF' }}>Swipe</span>
        </span>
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
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {STEPS.map((_, i) => (
                <div key={i} style={{ flex: 1, height: 4, borderRadius: '4px', background: i <= step ? 'linear-gradient(90deg, #FF6B6B, #FF8E53)' : 'var(--bg-elevated)', transition: 'all 0.3s ease' }} />
              ))}
            </div>
          </div>

          <div className="glass" style={{ borderRadius: '24px', padding: '28px', marginBottom: '20px', animation: 'fadeIn 0.4s ease' }}>

            {step === 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Business Name *</label>
                  <input type="text" placeholder="Cafe Aroma" value={form.businessName} onChange={(e) => setForm((f) => ({ ...f, businessName: e.target.value }))} className="input-field" id="v-biz-name" />
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Owner / Contact Name *</label>
                  <input type="text" placeholder="Prem Kumar" value={form.ownerName} onChange={(e) => setForm((f) => ({ ...f, ownerName: e.target.value }))} className="input-field" id="v-owner-name" />
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Phone Number *</label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <div style={{ padding: '14px', background: 'var(--bg-elevated)', borderRadius: '14px', border: '1.5px solid var(--border-subtle)', color: '#9B8FFF', fontWeight: 600 }}>🇮🇳 +91</div>
                    <input type="tel" maxLength={10} placeholder="10-digit number" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value.replace(/\D/g, '') }))} className="input-field" id="v-phone" />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Business Email</label>
                  <input type="email" placeholder="business@example.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="input-field" id="v-email" />
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Business Category *</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {CATEGORIES.map((c) => (
                      <button key={c} onClick={() => setForm((f) => ({ ...f, category: c }))}
                        style={{
                          padding: '7px 12px', borderRadius: '100px', border: '1.5px solid', cursor: 'pointer',
                          fontSize: '12px', fontWeight: 500, transition: 'all 0.2s ease',
                          background: form.category === c ? 'rgba(255,107,107,0.15)' : 'transparent',
                          borderColor: form.category === c ? '#FF6B6B' : 'var(--border-subtle)',
                          color: form.category === c ? '#FF6B6B' : '#9898B8',
                        }}>
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>City *</label>
                  <select value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} className="input-field" id="v-city">
                    <option value="">Select City</option>
                    {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Business Description</label>
                  <textarea placeholder="Tell candidates about your business..." value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className="input-field" rows={3} id="v-desc" />
                </div>
              </div>
            )}

            {step === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ background: 'rgba(108,99,255,0.1)', borderRadius: '14px', padding: '14px', border: '1px solid rgba(108,99,255,0.2)' }}>
                  <p style={{ fontSize: '13px', fontWeight: 600, color: '#9B8FFF', marginBottom: '4px' }}>🔒 Why do we verify employers?</p>
                  <p style={{ fontSize: '12px', color: '#9898B8', lineHeight: 1.6 }}>
                    Our #1 goal is protecting job seekers from scams. Verified employers get a Trust Badge that attracts 5x more candidates.
                  </p>
                </div>

                {[
                  { key: 'gstUploaded', icon: '📄', label: 'GST Certificate', sub: 'Upload GST registration certificate' },
                  { key: 'licenseUploaded', icon: '🏪', label: 'Shop/Business License', sub: 'Municipal or state license' },
                ].map((item) => (
                  <div
                    key={item.key}
                    onClick={() => { setForm((f) => ({ ...f, [item.key]: true })); toast.success(`${item.label} uploaded! ✅`); }}
                    style={{
                      border: '2px dashed',
                      borderColor: form[item.key as keyof typeof form] ? '#6BCB77' : 'var(--border-subtle)',
                      borderRadius: '16px', padding: '20px', textAlign: 'center', cursor: 'pointer',
                      background: form[item.key as keyof typeof form] ? 'rgba(107,203,119,0.05)' : 'var(--bg-elevated)',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <div style={{ fontSize: '28px', marginBottom: '6px' }}>{form[item.key as keyof typeof form] ? '✅' : item.icon}</div>
                    <p style={{ fontSize: '14px', fontWeight: 600, color: form[item.key as keyof typeof form] ? '#6BCB77' : '#9898B8' }}>
                      {form[item.key as keyof typeof form] ? 'Uploaded!' : item.label}
                    </p>
                    <p style={{ fontSize: '11px', color: '#5A5A7A', marginTop: '2px' }}>{item.sub}</p>
                  </div>
                ))}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <p style={{ fontSize: '12px', color: '#5A5A7A' }}>Verification status:</p>
                  {[
                    { label: 'GST Certificate', done: form.gstUploaded },
                    { label: 'Business License', done: form.licenseUploaded },
                    { label: 'Phone Verified', done: !!form.phone },
                  ].map((v) => (
                    <div key={v.label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: 20, height: 20, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: v.done ? 'rgba(107,203,119,0.2)' : 'var(--bg-elevated)', border: '1.5px solid', borderColor: v.done ? '#6BCB77' : 'var(--border-subtle)', fontSize: '11px' }}>
                        {v.done ? '✓' : ''}
                      </div>
                      <span style={{ fontSize: '13px', color: v.done ? '#6BCB77' : '#9898B8' }}>{v.label}</span>
                    </div>
                  ))}
                </div>

                <p style={{ fontSize: '12px', color: '#5A5A7A', fontStyle: 'italic' }}>
                  * You can skip for now and submit docs later. Your profile will show &ldquo;Pending Verification&rdquo; until approved.
                </p>
              </div>
            )}

            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <p style={{ fontSize: '13px', color: '#9898B8' }}>Post your first job to start finding candidates!</p>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Job Title *</label>
                  <input type="text" placeholder="e.g., Cafe Helper, Social Media Manager" value={form.jobTitle} onChange={(e) => setForm((f) => ({ ...f, jobTitle: e.target.value }))} className="input-field" id="v-job-title" />
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Job Description *</label>
                  <textarea placeholder="Describe what the candidate will do..." value={form.jobDesc} onChange={(e) => setForm((f) => ({ ...f, jobDesc: e.target.value }))} className="input-field" rows={4} id="v-job-desc" />
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Salary (₹) *</label>
                    <input type="number" placeholder="500" value={form.salary} onChange={(e) => setForm((f) => ({ ...f, salary: e.target.value }))} className="input-field" id="v-salary" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Per</label>
                    <select value={form.salaryPeriod} onChange={(e) => setForm((f) => ({ ...f, salaryPeriod: e.target.value }))} className="input-field" id="v-salary-period">
                      <option value="day">Day</option>
                      <option value="week">Week</option>
                      <option value="month">Month</option>
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Hours/Day</label>
                    <input type="text" placeholder="4 hours" value={form.hours} onChange={(e) => setForm((f) => ({ ...f, hours: e.target.value }))} className="input-field" id="v-hours" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Shift</label>
                    <select value={form.shift} onChange={(e) => setForm((f) => ({ ...f, shift: e.target.value }))} className="input-field" id="v-shift">
                      <option value="">Select</option>
                      <option value="Morning">Morning</option>
                      <option value="Afternoon">Afternoon</option>
                      <option value="Evening">Evening</option>
                      <option value="Night">Night</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#9898B8', marginBottom: '8px', display: 'block' }}>Required Skills (comma-separated)</label>
                  <input type="text" placeholder="Communication, Basic English, Punctuality" value={form.skills} onChange={(e) => setForm((f) => ({ ...f, skills: e.target.value }))} className="input-field" id="v-skills" />
                </div>
              </div>
            )}

            {step === 3 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#F0F0FF' }}>Review Your Account</h3>

                {/* Business info */}
                <div style={{ background: 'var(--bg-elevated)', borderRadius: '16px', padding: '16px' }}>
                  <p style={{ fontSize: '11px', fontWeight: 600, color: '#5A5A7A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>Business Details</p>
                  {[
                    ['Business', form.businessName || '—'],
                    ['Owner', form.ownerName || '—'],
                    ['Category', form.category || '—'],
                    ['City', form.city || '—'],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ fontSize: '13px', color: '#5A5A7A' }}>{k}</span>
                      <span style={{ fontSize: '13px', color: '#F0F0FF', fontWeight: 500 }}>{v}</span>
                    </div>
                  ))}
                </div>

                {/* First job */}
                {form.jobTitle && (
                  <div style={{ background: 'var(--bg-elevated)', borderRadius: '16px', padding: '16px' }}>
                    <p style={{ fontSize: '11px', fontWeight: 600, color: '#5A5A7A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>First Job Post</p>
                    {[
                      ['Title', form.jobTitle],
                      ['Salary', form.salary ? `₹${form.salary}/${form.salaryPeriod}` : '—'],
                      ['Hours', form.hours || '—'],
                      ['Shift', form.shift || '—'],
                    ].map(([k, v]) => (
                      <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '13px', color: '#5A5A7A' }}>{k}</span>
                        <span style={{ fontSize: '13px', color: '#F0F0FF', fontWeight: 500 }}>{v}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Trust note */}
                <div style={{ background: 'rgba(107,203,119,0.1)', border: '1px solid rgba(107,203,119,0.2)', borderRadius: '14px', padding: '14px' }}>
                  <p style={{ fontSize: '13px', color: '#6BCB77', fontWeight: 600 }}>
                    ✅ Your account will be reviewed within 24 hours
                  </p>
                  <p style={{ fontSize: '12px', color: '#9898B8', marginTop: '4px', lineHeight: 1.5 }}>
                    Once approved, you&apos;ll receive a Verified Employer badge and start matching with candidates immediately.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            {step > 0 && <button className="btn-secondary" onClick={prevStep} style={{ flex: 1 }}>← Back</button>}
            {step < STEPS.length - 1 ? (
              <button className="btn-primary" onClick={nextStep} style={{ flex: 1, background: 'linear-gradient(135deg, #FF6B6B, #FF8E53)' }}>Continue →</button>
            ) : (
              <button className="btn-primary" onClick={handleSubmit} disabled={loading} style={{ flex: 1, background: 'linear-gradient(135deg, #FF6B6B, #FF8E53)', opacity: loading ? 0.7 : 1 }} id="btn-create-vendor">
                {loading ? '⏳ Creating Account...' : '🚀 Launch My Account!'}
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
