'use client';

import { useEffect, useState } from 'react';

interface Submission {
  id: string;
  full_name: string;
  email: string;
  career_goal: string;
  recommendation: string;
  created_at: string;
  highest_qualification: string;
  years_experience: number;
  current_profession: string;
}

const CHIP_CLASS: Record<string, string> = {
  'Certification Program': 'chip-cert',
  'DBA': 'chip-dba',
  'PhD': 'chip-phd',
  'Honorary Doctorate': 'chip-honorary',
};

const CHIP_EMOJI: Record<string, string> = {
  'Certification Program': '📜',
  'DBA': '💼',
  'PhD': '🔬',
  'Honorary Doctorate': '🎓',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const QUAL_LABEL: Record<string, string> = {
  high_school: 'High School',
  diploma: 'Diploma',
  bachelors: "Bachelor's",
  masters: "Master's",
  phd: 'PhD',
  other: 'Other',
};

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetch('/api/submissions')
      .then((r) => r.json())
      .then((d) => {
        if (d.error) setError(d.error);
        else setSubmissions(d.submissions || []);
      })
      .catch(() => setError('Failed to load submissions. Please try again.'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = submissions.filter((s) => {
    const matchSearch =
      search === '' ||
      s.full_name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.recommendation.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || s.recommendation === filter;
    return matchSearch && matchFilter;
  });

  const counts = submissions.reduce(
    (acc, s) => {
      acc[s.recommendation] = (acc[s.recommendation] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  return (
    <main className="page-wrapper">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: 'var(--space-2xl)' }} className="animate-fade-up">
          <div className="hero-eyebrow" style={{ display: 'inline-flex', marginBottom: '16px' }}>
            <span>📊</span>
            <span>Admin Dashboard</span>
          </div>
          <h1 style={{ marginBottom: '8px' }}>
            All Submissions
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            {submissions.length} total submissions across all pathways.
          </p>
        </div>

        {/* Stats */}
        {submissions.length > 0 && (
          <div
            className="glass-card animate-fade-up"
            style={{
              padding: 'var(--space-xl)',
              marginBottom: 'var(--space-xl)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: 'var(--space-lg)',
            }}
          >
            <div className="stat-item">
              <div className="stat-value">{submissions.length}</div>
              <div className="stat-label">Total</div>
            </div>
            {Object.entries(counts).map(([rec, count]) => (
              <div key={rec} className="stat-item">
                <div className="stat-value">{CHIP_EMOJI[rec]} {count}</div>
                <div className="stat-label">{rec}</div>
              </div>
            ))}
          </div>
        )}

        {/* Search & Filter */}
        <div className="submissions-header animate-fade-up">
          <div className="search-bar">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              id="search-input"
              type="text"
              className="form-input"
              placeholder="Search by name, email, recommendation..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['All', 'Certification Program', 'DBA', 'PhD', 'Honorary Doctorate'].map((f) => (
              <button
                key={f}
                className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton" style={{ height: '64px', borderRadius: '12px' }} />
            ))}
          </div>
        )}

        {!loading && error && (
          <div
            style={{
              background: 'rgba(239,68,68,0.1)',
              border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
              color: '#fca5a5',
              textAlign: 'center',
            }}
          >
            ⚠ {error}
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="glass-card empty-state animate-scale-in">
            <div className="empty-icon">📭</div>
            <h3 style={{ marginBottom: '8px' }}>
              {submissions.length === 0 ? 'No submissions yet' : 'No results found'}
            </h3>
            <p style={{ fontSize: '0.9rem', marginBottom: '24px' }}>
              {submissions.length === 0
                ? 'Be the first to get a recommendation!'
                : 'Try adjusting your search or filter.'}
            </p>
            {submissions.length === 0 && (
              <a href="/" className="btn btn-primary">Get a Recommendation</a>
            )}
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="table-wrapper glass-card animate-scale-in" style={{ padding: 0 }}>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Qualification</th>
                  <th>Experience</th>
                  <th>Career Goal</th>
                  <th>Recommendation</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.id}>
                    <td className="td-name">{s.full_name}</td>
                    <td className="td-email">{s.email}</td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                      {QUAL_LABEL[s.highest_qualification] || s.highest_qualification}
                    </td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                      {s.years_experience} yr{s.years_experience !== 1 ? 's' : ''}
                    </td>
                    <td style={{ maxWidth: '220px' }}>
                      <span
                        title={s.career_goal}
                        style={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          display: 'block',
                          maxWidth: '220px',
                        }}
                      >
                        {s.career_goal}
                      </span>
                    </td>
                    <td>
                      <span className={`recommendation-chip ${CHIP_CLASS[s.recommendation] || ''}`}>
                        {CHIP_EMOJI[s.recommendation]} {s.recommendation}
                      </span>
                    </td>
                    <td className="td-date">{formatDate(s.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div style={{ height: '80px' }} />
      </div>
    </main>
  );
}
