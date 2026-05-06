import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      num: '01',
      title: 'Parse & Validate',
      desc: 'Extract all unique letters from the equation. Identify leading letters (cannot be zero). Verify the puzzle has ≤10 unique letters.'
    },
    {
      num: '02',
      title: 'Constrain & Prune',
      desc: 'Build a domain (0–9) for each letter. Apply leading-zero constraints. Run AC-3 or forward checking to eliminate impossible values early.'
    },
    {
      num: '03',
      title: 'Search & Verify',
      desc: 'Backtrack through assignments using MRV ordering. When all letters are assigned, verify the arithmetic holds. Collect all valid solutions.'
    }
  ];

  return (
    <section id="how" style={{
      position: 'relative',
      zIndex: 1,
      padding: '8rem 2rem',
      maxWidth: '1100px',
      margin: '0 auto'
    }}>
      <p className="section-tag reveal">Process</p>
      <h2 style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 'clamp(48px, 6vw, 80px)',
        lineHeight: 0.95,
        marginBottom: '1rem'
      }} className="reveal">How It<br/>Solves.</h2>
      <p style={{
        fontSize: '15px',
        color: 'var(--muted2)',
        marginBottom: '4rem',
        maxWidth: '480px'
      }} className="reveal">Three steps from puzzle to answer.</p>

      <div className="steps-grid reveal" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '2px',
        marginTop: '4rem'
      }}>
        {steps.map((step) => (
          <div key={step.num} className="step-card" style={{
            background: 'var(--bg2)',
            border: '1px solid var(--border)',
            padding: '2.5rem 2rem',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '64px',
              color: 'rgba(200,241,53,0.1)',
              lineHeight: 1,
              marginBottom: '1rem'
            }}>{step.num}</div>
            <div style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '12px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--text)',
              marginBottom: '0.75rem'
            }}>{step.title}</div>
            <div style={{
              fontSize: '13px',
              color: 'var(--muted2)',
              lineHeight: 1.7
            }}>{step.desc}</div>
          </div>
        ))}
      </div>
      <style>{`
        .step-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(200,241,53,0.4), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .step-card:hover::before { opacity: 1; }
        @media (max-width: 900px) {
          .steps-grid { grid-template-columns: 1fr !important; gap: 1px; }
        }
      `}</style>
    </section>
  );
};

export default HowItWorks;
