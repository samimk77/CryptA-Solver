import React from 'react';
import { ALGORITHMS } from '../hooks/useSolver';

const AlgorithmShowcase = () => {
  return (
    <section id="algorithms" style={{
      position: 'relative',
      zIndex: 1,
      background: 'var(--bg2)',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      padding: '8rem 2rem'
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <p className="section-tag reveal">Under the Hood</p>
        <h2 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(48px, 6vw, 80px)',
          lineHeight: 0.95,
          marginBottom: '1rem'
        }} className="reveal">Four<br/>Algorithms.</h2>
        <p style={{
          fontSize: '15px',
          color: 'var(--muted2)',
          marginBottom: '4rem',
          maxWidth: '480px'
        }} className="reveal">From brute force to intelligent heuristics — each adds a layer of AI reasoning.</p>

        <div className="algo-cards reveal" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 0,
          border: '1px solid var(--border)',
          marginTop: '4rem'
        }}>
          {ALGORITHMS.map((algo, i) => (
            <div key={algo.id} className="algo-card" style={{
              padding: '2rem',
              borderRight: i < ALGORITHMS.length - 1 ? '1px solid var(--border)' : 'none',
              position: 'relative',
              transition: 'background 0.2s'
            }}>
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '52px',
                color: 'var(--border2)',
                lineHeight: 1,
                marginBottom: '1rem'
              }}>0{i + 1}</div>
              <div style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                marginBottom: '0.75rem'
              }}>{algo.name}</div>
              <div style={{
                fontSize: '13px',
                color: 'var(--muted2)',
                lineHeight: 1.6,
                marginBottom: '1rem'
              }}>{algo.desc}</div>
              <span style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '9px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '3px 8px',
                border: '1px solid var(--border2)',
                color: 'var(--muted)',
                display: 'inline-block'
              }}>{algo.label}</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .algo-card:hover { background: rgba(200,241,53,0.03); }
        @media (max-width: 900px) {
          .algo-cards { grid-template-columns: repeat(2, 1fr) !important; }
          .algo-card:nth-child(2) { border-right: none !important; }
          .algo-card:nth-child(3), .algo-card:nth-child(4) { border-top: 1px solid var(--border); }
        }
      `}</style>
    </section>
  );
};

export default AlgorithmShowcase;
