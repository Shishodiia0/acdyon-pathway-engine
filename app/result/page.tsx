'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface RecommendationData {
  recommendation: string;
  reason: string;
  nextSteps: string[];
  badge: string;
  color: string;
  profile: {
    fullName: string;
    careerGoal: string;
    highestQualification: string;
    yearsExperience: number;
  };
}

const CHIP_CLASS: Record<string, string> = {
  'Certification Program': 'chip-cert',
  'DBA': 'chip-dba',
  'PhD': 'chip-phd',
  'Honorary Doctorate': 'chip-honorary',
};

export default function ResultPage() {
  const router = useRouter();
  const [data, setData] = useState<RecommendationData | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem('recommendation');
    if (!raw) {
      router.push('/');
      return;
    }
    setData(JSON.parse(raw));
  }, [router]);

  const handleCopy = () => {
    if (!data) return;
    const text = `My Academic Pathway Recommendation: ${data.recommendation}\n\n${data.reason}\n\nNext Steps:\n${data.nextSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const qualLabel: Record<string, string> = {
    high_school: 'High School',
    diploma: 'Diploma',
    bachelors: "Bachelor's",
    masters: "Master's",
    phd: 'PhD',
    other: 'Other',
  };

  if (!data) {
    return (
      <main className="page-wrapper">
        <div className="container" style={{ textAlign: 'center', paddingTop: '80px' }}>
          <div className="spinner" style={{ width: 40, height: 40, borderWidth: 3, margin: '0 auto' }} />
        </div>
      </main>
    );
  }

  return (
    <main className="page-wrapper">
      <div className="container">
        {/* Result Hero */}
        <div className="result-hero animate-fade-up">
          <span className="result-badge">{data.badge}</span>
          <div className="hero-eyebrow" style={{ display: 'inline-flex', marginBottom: '16px' }}>
            <span>✨</span>
            <span>Your Personalized Recommendation</span>
          </div>
          <h1 className="result-recommendation">
            <span
              style={{
                background: `linear-gradient(135deg, ${data.color}, #818cf8)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {data.recommendation}
            </span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '8px' }}>
            recommended for{' '}
            <strong style={{ color: 'var(--text-primary)' }}>{data.profile.fullName}</strong>
          </p>
        </div>

        {/* Main Card */}
        <div className="glass-card result-card animate-scale-in" style={{ borderColor: `${data.color}33` }}>
          {/* Profile chips */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
            <span className={`badge ${CHIP_CLASS[data.recommendation] || 'badge-accent'}`}>
              {data.recommendation}
            </span>
            <span className="badge" style={{ background: 'var(--bg-input)', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }}>
              {data.profile.yearsExperience} {data.profile.yearsExperience === 1 ? 'yr' : 'yrs'} experience
            </span>
            <span className="badge" style={{ background: 'var(--bg-input)', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }}>
              {qualLabel[data.profile.highestQualification] || data.profile.highestQualification}
            </span>
          </div>

          {/* Reason */}
          <h3 style={{ marginBottom: '12px', color: 'var(--text-primary)' }}>Why this pathway?</h3>
          <p className="result-reason">{data.reason}</p>

          <div className="divider" />

          {/* Next Steps */}
          <h3 style={{ marginBottom: '16px', color: 'var(--text-primary)' }}>🗺 Your Next Steps</h3>
          <ol className="next-steps-list">
            {data.nextSteps.map((step, i) => (
              <li key={i}>
                <div className="step-number">{i + 1}</div>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="divider" />

          {/* Actions */}
          <div
            style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <button
              id="copy-recommendation"
              className="btn btn-secondary"
              onClick={handleCopy}
            >
              {copied ? '✅ Copied!' : '📋 Copy Recommendation'}
            </button>
            <a id="view-submissions" href="/submissions" className="btn btn-secondary">
              📊 View All Submissions
            </a>
            <a id="start-over" href="/" className="btn btn-primary">
              ✨ Get Another Recommendation
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <p
          style={{
            textAlign: 'center',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
            marginTop: '32px',
          }}
        >
          This recommendation is generated by a rules-based engine and is for guidance only.
          Consult an academic advisor for personalised counsel.
        </p>

        <div style={{ height: '80px' }} />
      </div>
    </main>
  );
}
