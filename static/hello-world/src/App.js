
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { invoke } from '@forge/bridge';
import './App.css';

function Waveform() {
  return (
    <svg className="waveform" viewBox="0 0 700 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="signalGradient" x1="0" x2="1">
          <stop offset="0%" stopColor="#83A83C" stopOpacity="0.1" />
          <stop offset="48%" stopColor="#C8FF54" />
          <stop offset="100%" stopColor="#C8FF54" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <path className="wave wave-back"
        d="M0 50 L70 50 L90 45 L105 56 L125 50 L175 50 L195 15 L210 83 L228 50 L280 50 L300 42 L315 59 L330 50 L390 50 L410 5 L427 94 L444 50 L500 50 L520 38 L540 63 L555 50 L620 50 L640 20 L655 80 L670 50 L700 50" />
      <path className="wave wave-front"
        d="M0 50 L70 50 L90 50 L105 50 L125 50 L175 50 L195 28 L210 72 L228 50 L280 50 L300 50 L315 50 L330 50 L390 50 L410 15 L427 85 L444 50 L500 50 L520 50 L540 50 L555 50 L620 50 L640 30 L655 70 L670 50 L700 50" />
    </svg>
  );
}

function RippleCore({ count }) {
  return (
    <div className="ripple-visual">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <div className="orbit orbit-four" />
      <div className="orbit-node node-one" />
      <div className="orbit-node node-two" />
      <div className="orbit-node node-three" />
      <div className="core-glow" />
      <div className="core"><span>R</span></div>
      <div className="core-caption">ISSUE ORIGIN</div>
      <div className="visual-count">{String(count).padStart(2, '0')} SIGNALS</div>
    </div>
  );
}

function App() {
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState('');

  const loadIssue = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await invoke('fetchIssueContext');
      setIssue(data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      console.error('RIPPLE issue context error:', err);
      setError(err?.message || 'Unable to retrieve Jira issue context.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadIssue();
  }, [loadIssue]);

  const signals = useMemo(() => {
    if (!issue) return [];

    const detected = [];
    const priority = (issue.priority || '').toLowerCase();
    const status = (issue.status || '').toLowerCase();
    const assignee = (issue.assignee || '').toLowerCase();

    if (
      priority.includes('highest') ||
      priority.includes('high') ||
      priority.includes('blocker') ||
      priority.includes('critical')
    ) {
      detected.push({
        id: 'priority',
        level: 'HIGH',
        title: 'High priority detected',
        description: 'This issue has a high priority classification. Review its urgency and delivery implications.',
        action: 'Confirm urgency and communicate ownership.'
      });
    }

    if (!assignee || assignee === 'unassigned') {
      detected.push({
        id: 'owner',
        level: 'WARNING',
        title: 'Ownership not assigned',
        description: 'No assignee is currently recorded for this issue.',
        action: 'Assign an owner to establish accountability.'
      });
    }

    if (!['done', 'resolved', 'closed', 'complete', 'completed'].some(
      value => status.includes(value)
    )) {
      detected.push({
        id: 'status',
        level: 'INFO',
        title: 'Issue remains open',
        description: `Current workflow status: ${issue.status || 'Unknown'}.`,
        action: 'Review progress and confirm the next step.'
      });
    }

    return detected;
  }, [issue]);

  const recommendations = useMemo(() => {
    if (!issue) return [];

    const items = [];
    if (signals.some(signal => signal.id === 'priority')) {
      items.push('Review the issue deadline and urgency.');
    }
    if (signals.some(signal => signal.id === 'owner')) {
      items.push('Assign a responsible team member.');
    }
    if (signals.some(signal => signal.id === 'status')) {
      items.push('Confirm the next workflow action.');
    }
    if (items.length === 0) {
      items.push('Continue monitoring the issue as it progresses.');
      items.push('Recheck context when the issue changes.');
    }
    return items;
  }, [issue, signals]);

  if (loading && !issue) {
    return (
      <main className="lab-shell">
        <div className="scan-line" />
        <header className="lab-header">
          <div className="brand"><span className="brand-symbol">R/</span> RIPPLE</div>
          <span className="system-status"><i /> INITIALIZING</span>
        </header>
        <section className="loading-screen">
          <div className="loader-ring" />
          <p>ESTABLISHING JIRA CONNECTION</p>
          <span>RETRIEVING ISSUE CONTEXT...</span>
        </section>
      </main>
    );
  }

  if (error && !issue) {
    return (
      <main className="lab-shell">
        <div className="scan-line" />
        <header className="lab-header">
          <div className="brand"><span className="brand-symbol">R/</span> RIPPLE</div>
          <span className="system-status offline"><i /> CONNECTION ERROR</span>
        </header>
        <section className="error-screen">
          <span className="eyebrow">SYSTEM ALERT / 001</span>
          <h1>Signal lost.</h1>
          <p>{error}</p>
          <button className="refresh-button" onClick={loadIssue}>RETRY CONNECTION ↗</button>
        </section>
      </main>
    );
  }

  return (
    <main className="lab-shell">
      <div className="background-grid" />
      <div className="scan-line" />

      <header className="lab-header">
        <div className="brand">
          <span className="brand-symbol">R/</span>
          <span>RIPPLE</span>
          <span className="brand-divider">/</span>
          <span className="brand-subtitle">CONTEXT INTELLIGENCE</span>
        </div>
        <div className="system-status"><i /> SYSTEM ONLINE</div>
      </header>

      <section className="hero-section">
        <div className="eyebrow"><span>01</span> / INTELLIGENCE LAB</div>
        <h1>EVERY ISSUE<br />HAS A <span>RIPPLE</span><span className="headline-period">.</span></h1>
        <div className="hero-bottom">
          <p>Observe the signal. Understand the context.<br />Act before the ripple spreads.</p>
          <div className="version-stamp">LAB EDITION<br />VER. 02.1.0</div>
        </div>
      </section>

      <section className="wave-section">
        <div className="section-label">
          <span>LIVE SIGNAL TRACE</span>
          <span className="trace-frequency">● MONITORING</span>
        </div>
        <Waveform />
        <div className="wave-axis">
          <span>LOW FREQUENCY</span>
          <span>CONTEXT SCAN</span>
          <span>HIGH FREQUENCY</span>
        </div>
      </section>

      {issue && (
        <>
          <section className="issue-section">
            <div className="section-heading">
              <span className="eyebrow">02 / SUBJECT UNDER OBSERVATION</span>
              <span className="live-dot">LIVE JIRA DATA</span>
            </div>

            <div className="issue-layout">
              <div className="issue-main">
                <div className="issue-key">{issue.key || 'UNKNOWN-00'}</div>
                <h2>{issue.summary || 'Untitled issue'}</h2>
                <div className="issue-tags">
                  <span>{issue.issueType || 'ISSUE'}</span>
                  <span>{issue.status || 'UNKNOWN'}</span>
                  <span>{issue.priority || 'NO PRIORITY'}</span>
                </div>
              </div>
              <RippleCore count={signals.length} />
            </div>

            <div className="context-strip">
              <div><span>ASSIGNEE</span><strong>{issue.assignee || 'Unassigned'}</strong></div>
              <div><span>PRIORITY</span><strong>{issue.priority || 'Not set'}</strong></div>
              <div><span>WORKFLOW</span><strong>{issue.status || 'Unknown'}</strong></div>
            </div>
          </section>

          <section className="signals-section">
            <div className="section-heading">
              <span className="eyebrow">03 / DETECTED SIGNALS</span>
              <span className="signal-total">{String(signals.length).padStart(2, '0')} FOUND</span>
            </div>

            {signals.length === 0 ? (
              <div className="empty-signal">
                <span className="empty-icon">✳</span>
                <div>
                  <strong>NO ACTIVE WARNING SIGNALS</strong>
                  <p>No configured heuristic warnings were detected in the current issue fields.</p>
                </div>
              </div>
            ) : (
              <div className="signal-list">
                {signals.map((signal, index) => (
                  <article className="signal-item" key={signal.id}>
                    <div className="signal-index">0{index + 1}</div>
                    <div className="signal-content">
                      <div className="signal-meta">
                        <span className={`severity severity-${signal.level.toLowerCase()}`}>{signal.level}</span>
                        <span className="detected-label">DETECTED</span>
                      </div>
                      <h3>{signal.title}</h3>
                      <p>{signal.description}</p>
                      <div className="signal-action">↳ {signal.action}</div>
                    </div>
                    <span className="signal-arrow">↗</span>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="recommendations-section">
            <div className="section-heading">
              <span className="eyebrow">04 / RECOMMENDED ACTIONS</span>
              <span className="action-label">NEXT MOVES</span>
            </div>
            {recommendations.map((item, index) => (
              <div className="recommendation" key={index}>
                <span className="recommendation-number">0{index + 1}</span>
                <span>{item}</span>
                <span className="recommendation-arrow">↗</span>
              </div>
            ))}
          </section>
        </>
      )}

      <footer className="lab-footer">
        <div className="footer-brand">R/ RIPPLE</div>
        <div className="footer-meta">
          <span>CONTEXT IS EVERYTHING.</span>
          <span>{lastUpdated ? `LAST SYNC ${lastUpdated}` : 'AWAITING SYNC'}</span>
        </div>
        <button className="refresh-button" onClick={loadIssue} disabled={loading}>
          {loading ? 'SCANNING...' : '↻ RE-SCAN CONTEXT'}
        </button>
        <div className="footer-disclaimer">
          SIGNALS ARE HEURISTIC INDICATORS BASED ON AVAILABLE ISSUE FIELDS.
          THEY DO NOT CONFIRM CROSS-PROJECT DEPENDENCIES.
        </div>
      </footer>
    </main>
  );
}

export default App;
