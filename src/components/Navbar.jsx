import React from 'react';

const Navbar = () => {
  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 3rem',
      height: '64px',
      background: 'rgba(8,8,8,0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)'
    }}>
      <div style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: '28px',
        letterSpacing: '0.1em',
        color: 'var(--accent)'
      }}>
        CRYPT<span style={{ color: 'var(--text)' }}>A</span>
      </div>
      <ul style={{
        display: 'flex',
        gap: '2.5rem',
        listStyle: 'none',
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '11px',
        letterSpacing: '0.12em',
        textTransform: 'uppercase'
      }}>
        <li><a href="#solver" style={{ color: 'var(--muted2)', textDecoration: 'none', transition: 'color 0.2s' }}>Solver</a></li>
        <li><a href="#algorithms" style={{ color: 'var(--muted2)', textDecoration: 'none', transition: 'color 0.2s' }}>Algorithms</a></li>
        <li><a href="#how" style={{ color: 'var(--muted2)', textDecoration: 'none', transition: 'color 0.2s' }}>How It Works</a></li>
      </ul>
      <a href="#solver" className="nav-cta" style={{
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '11px',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        padding: '8px 20px',
        border: '1px solid var(--accent)',
        color: 'var(--accent)',
        background: 'transparent',
        cursor: 'pointer',
        transition: 'all 0.2s',
        textDecoration: 'none'
      }}>
        Try It Free
      </a>
      <style>{`
        .nav-cta:hover {
          background: var(--accent);
          color: var(--bg);
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
