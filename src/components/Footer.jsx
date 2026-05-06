import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      position: 'relative',
      zIndex: 1,
      background: 'var(--bg)',
      borderTop: '1px solid var(--border)',
      padding: '4rem 3rem'
    }}>
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '3rem',
        alignItems: 'start'
      }} className="footer-inner">
        <div>
          <div style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '36px',
            color: 'var(--accent)',
            marginBottom: '0.5rem'
          }}>CRYPTA</div>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '11px',
            color: 'var(--muted)',
            letterSpacing: '0.1em'
          }}>// cryptarithmetic solver</div>
        </div>
        <div className="footer-col">
          <h4 style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '10px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--muted2)',
            marginBottom: '1rem'
          }}>Algorithms</h4>
          <ul style={{ listStyle: 'none' }}>
            {['Naive Backtracking', 'Forward Checking', 'AC-3 Arc Consistency', 'MRV + LCV Heuristics'].map((item) => (
              <li key={item} style={{ fontSize: '13px', color: 'var(--muted)', padding: '4px 0', fontFamily: "'IBM Plex Mono', monospace" }}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4 style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '10px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--muted2)',
            marginBottom: '1rem'
          }}>Built With</h4>
          <ul style={{ listStyle: 'none' }}>
            {['React 18+', 'Vite', 'CSP Framework', 'Zero Dependencies'].map((item) => (
              <li key={item} style={{ fontSize: '13px', color: 'var(--muted)', padding: '4px 0', fontFamily: "'IBM Plex Mono', monospace" }}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div style={{
        maxWidth: '1100px',
        margin: '3rem auto 0',
        paddingTop: '2rem',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '10px',
        letterSpacing: '0.1em',
        color: 'var(--muted)'
      }} className="footer-bottom">
        <span>© 2025 CRYPTA — AI/ML Project</span>
        <span>CRYPTARITHMETIC SOLVER v3.0 (React)</span>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .footer-inner { grid-template-columns: 1fr !important; gap: 2rem; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
