'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type Qualification = 'high_school' | 'diploma' | 'bachelors' | 'masters' | 'phd' | 'other';

interface FormData {
  fullName: string;
  email: string;
  highestQualification: Qualification | '';
  yearsExperience: number;
  currentProfession: string;
  careerGoal: string;
}

interface FieldErrors {
  fullName?: string;
  email?: string;
  highestQualification?: string;
  currentProfession?: string;
  careerGoal?: string;
}

const PATHWAYS = [
  { badge: '📜', name: 'Certification Program', color: '#10b981' },
  { badge: '💼', name: 'DBA', color: '#0ea5e9' },
  { badge: '🔬', name: 'PhD', color: '#8b5cf6' },
  { badge: '🎓', name: 'Honorary Doctorate', color: '#f59e0b' },
];

const QUALIFICATION_OPTIONS = [
  { value: 'high_school', label: 'High School / Secondary' },
  { value: 'diploma', label: 'Diploma / Associate Degree' },
  { value: 'bachelors', label: "Bachelor's Degree" },
  { value: 'masters', label: "Master's Degree" },
  { value: 'phd', label: 'PhD / Doctorate' },
  { value: 'other', label: 'Other' },
];

export default function HomePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [apiError, setApiError] = useState('');

  const [form, setForm] = useState<FormData>({
    fullName: '',
    email: '',
    highestQualification: '',
    yearsExperience: 5,
    currentProfession: '',
    careerGoal: '',
  });

  const update = (field: keyof FormData, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
    setApiError('');
  };

  const validateStep = (s: number): boolean => {
    const newErrors: FieldErrors = {};
    if (s === 1) {
      if (!form.fullName.trim()) newErrors.fullName = 'Full name is required.';
      if (!form.email.trim()) {
        newErrors.email = 'Email is required.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        newErrors.email = 'Please enter a valid email address.';
      }
    }
    if (s === 2) {
      if (!form.highestQualification) newErrors.highestQualification = 'Please select your qualification.';
      if (!form.currentProfession.trim()) newErrors.currentProfession = 'Current profession is required.';
    }
    if (s === 3) {
      if (!form.careerGoal.trim() || form.careerGoal.trim().length < 20) {
        newErrors.careerGoal = 'Please describe your career goal in at least 20 characters.';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(step)) setStep((s) => s + 1);
  };

  const prevStep = () => setStep((s) => s - 1);

  const handleSubmit = async () => {
    if (!validateStep(3)) return;
    setLoading(true);
    setApiError('');
    try {
      const res = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          highestQualification: form.highestQualification,
          yearsExperience: form.yearsExperience,
          currentProfession: form.currentProfession,
          careerGoal: form.careerGoal,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed.');
      // Store result in sessionStorage for result page
      sessionStorage.setItem('recommendation', JSON.stringify(data));
      router.push('/result');
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-eyebrow animate-fade-in">
            <span>✨</span>
            <span>AI-Powered Academic Guidance</span>
          </div>
          <h1 className="hero-title animate-fade-up">
            Find Your <span className="gradient-text">Academic Pathway</span>
          </h1>
          <p className="hero-subtitle animate-fade-up">
            Answer a few questions about your background and career goals. Our engine will recommend
            the perfect academic pathway for you — in seconds.
          </p>

          {/* Pathway previews */}
          <div className="pathways-grid animate-fade-up">
            {PATHWAYS.map((p) => (
              <div key={p.name} className="pathway-card">
                <span className="pathway-icon">{p.badge}</span>
                <div className="pathway-name">{p.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section>
        <div className="container">
          <div className="glass-card form-container animate-scale-in">
            {/* Step Indicator */}
            <div className="step-indicator">
              {[1, 2, 3].map((n, i) => (
                <div key={n} className="step-item">
                  <div className="step-wrapper">
                    <div
                      className={`step-circle ${
                        step > n ? 'completed' : step === n ? 'active' : 'pending'
                      }`}
                    >
                      {step > n ? '✓' : n}
                    </div>
                    <span className="step-label">
                      {n === 1 ? 'Personal' : n === 2 ? 'Academic' : 'Goals'}
                    </span>
                  </div>
                  {i < 2 && (
                    <div className={`step-line ${step > n ? 'completed' : ''}`} />
                  )}
                </div>
              ))}
            </div>

            {/* Step 1 */}
            {step === 1 && (
              <div className="form-step">
                <h2 className="form-step-title">Personal Information</h2>
                <p className="form-step-subtitle">Let&apos;s start with the basics.</p>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="fullName">Full Name *</label>
                    <input
                      id="fullName"
                      type="text"
                      className="form-input"
                      placeholder="Jane Doe"
                      value={form.fullName}
                      onChange={(e) => update('fullName', e.target.value)}
                    />
                    {errors.fullName && <span className="form-error">⚠ {errors.fullName}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      type="email"
                      className="form-input"
                      placeholder="jane@example.com"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                    />
                    {errors.email && <span className="form-error">⚠ {errors.email}</span>}
                  </div>
                </div>
                <div className="form-actions">
                  <div />
                  <button id="step1-next" className="btn btn-primary btn-lg" onClick={nextStep}>
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className="form-step">
                <h2 className="form-step-title">Academic & Professional Background</h2>
                <p className="form-step-subtitle">Tell us about your experience and qualifications.</p>
                <div className="form-grid">
                  <div className="form-group full">
                    <label className="form-label" htmlFor="qualification">Highest Qualification *</label>
                    <select
                      id="qualification"
                      className="form-select"
                      value={form.highestQualification}
                      onChange={(e) => update('highestQualification', e.target.value)}
                    >
                      <option value="">Select your qualification</option>
                      {QUALIFICATION_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                    {errors.highestQualification && (
                      <span className="form-error">⚠ {errors.highestQualification}</span>
                    )}
                  </div>
                  <div className="form-group full">
                    <label className="form-label" htmlFor="experience">
                      Years of Work Experience
                    </label>
                    <div className="range-value">
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>0 years</span>
                      <span className="range-current">{form.yearsExperience} {form.yearsExperience === 1 ? 'yr' : 'yrs'}</span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>30 years</span>
                    </div>
                    <input
                      id="experience"
                      type="range"
                      className="form-range"
                      min={0}
                      max={30}
                      value={form.yearsExperience}
                      onChange={(e) => update('yearsExperience', Number(e.target.value))}
                    />
                  </div>
                  <div className="form-group full">
                    <label className="form-label" htmlFor="profession">Current Profession *</label>
                    <input
                      id="profession"
                      type="text"
                      className="form-input"
                      placeholder="e.g. Software Engineer, Marketing Manager, Doctor..."
                      value={form.currentProfession}
                      onChange={(e) => update('currentProfession', e.target.value)}
                    />
                    {errors.currentProfession && (
                      <span className="form-error">⚠ {errors.currentProfession}</span>
                    )}
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-ghost" onClick={prevStep}>← Back</button>
                  <button id="step2-next" className="btn btn-primary btn-lg" onClick={nextStep}>
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div className="form-step">
                <h2 className="form-step-title">Your Career Vision</h2>
                <p className="form-step-subtitle">
                  Tell us where you want to go — the more detail, the better the recommendation.
                </p>
                <div className="form-group">
                  <label className="form-label" htmlFor="careerGoal">Career Goal *</label>
                  <textarea
                    id="careerGoal"
                    className="form-textarea"
                    style={{ minHeight: '140px' }}
                    placeholder="e.g. I want to transition into research, become a published author in my field, lead a Fortune 500 company, or pivot to academia as a professor..."
                    value={form.careerGoal}
                    onChange={(e) => update('careerGoal', e.target.value)}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    {errors.careerGoal ? (
                      <span className="form-error">⚠ {errors.careerGoal}</span>
                    ) : (
                      <span />
                    )}
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {form.careerGoal.length} chars
                    </span>
                  </div>
                </div>

                {apiError && (
                  <div
                    style={{
                      background: 'rgba(239,68,68,0.1)',
                      border: '1px solid rgba(239,68,68,0.3)',
                      borderRadius: 'var(--radius-md)',
                      padding: '12px 16px',
                      color: '#fca5a5',
                      fontSize: '0.875rem',
                      marginTop: '16px',
                    }}
                  >
                    ⚠ {apiError}
                  </div>
                )}

                <div className="form-actions">
                  <button className="btn btn-ghost" onClick={prevStep} disabled={loading}>← Back</button>
                  <button
                    id="submit-form"
                    className="btn btn-primary btn-lg"
                    onClick={handleSubmit}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="spinner" />
                        Analyzing...
                      </>
                    ) : (
                      '🚀 Get My Recommendation'
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer spacing */}
      <div style={{ height: '80px' }} />
    </main>
  );
}
