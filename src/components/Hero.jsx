import React from 'react';

const Hero = () => {
  return (
    <section id="hero" style={{
      position: 'relative',
      zIndex: 1,
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '64px 2rem 0',
      textAlign: 'center',
      overflow: 'hidden'
    }}>
      <p style={{
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '11px',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: 'var(--accent)',
        marginBottom: '2rem',
        animation: 'fadeUp 0.8s ease 0.2s forwards',
        opacity: 0
      }}>
        AI/ML Project — Constraint Satisfaction Problem
      </p>
      <h1 style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 'clamp(80px, 14vw, 180px)',
        lineHeight: 0.9,
        letterSpacing: '0.02em',
        marginBottom: '1.5rem',
        animation: 'fadeUp 0.8s ease 0.35s forwards',
        opacity: 0
      }}>
        <span style={{ display: 'block', color: 'var(--text)' }}>Crack Every</span>
        <span style={{ display: 'block', color: 'var(--accent)' }}>Cipher.</span>
      </h1>
      <p style={{
        fontSize: '16px',
        color: 'var(--muted2)',
        maxWidth: '520px',
        lineHeight: 1.7,
        marginBottom: '3rem',
        animation: 'fadeUp 0.8s ease 0.5s forwards',
        opacity: 0
      }}>
        A full cryptarithmetic solver powered by backtracking, arc consistency, and heuristic search. Each letter hides a digit — find them all.
      </p>
      <div style={{
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
        animation: 'fadeUp 0.8s ease 0.65s forwards',
        opacity: 0
      }}>
        <a href="#solver" className="btn-primary" style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '12px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          padding: '14px 36px',
          background: 'var(--accent)',
          color: 'var(--bg)',
          border: 'none',
          cursor: 'pointer',
          fontWeight: 700,
          transition: 'all 0.2s',
          textDecoration: 'none',
          display: 'inline-block'
        }}>Start Solving</a>
        <a href="#algorithms" className="btn-ghost" style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '12px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          padding: '14px 36px',
          background: 'transparent',
          color: 'var(--muted2)',
          border: '1px solid var(--border2)',
          cursor: 'pointer',
          transition: 'all 0.2s',
          textDecoration: 'none',
          display: 'inline-block'
        }}>View Algorithms</a>
      </div>
      
      <div style={{
        marginTop: '5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.5rem',
        fontFamily: "'IBM Plex Mono', monospace",
        animation: 'fadeUp 0.8s ease 0.8s forwards',
        opacity: 0
      }}>
        <div className="hero-eq-word" style={{ fontSize: 'clamp(18px, 3vw, 32px)', fontWeight: 700, letterSpacing: '0.15em' }}>
          <span style={{ color: 'var(--accent)', animation: 'letterPulse 2.5s ease-in-out infinite' }}>S</span>
          <span style={{ color: 'var(--accent)', animation: 'letterPulse 2.5s ease-in-out infinite', animationDelay: '0.15s' }}>E</span>
          <span style={{ color: 'var(--accent)', animation: 'letterPulse 2.5s ease-in-out infinite', animationDelay: '0.3s' }}>N</span>
          <span style={{ color: 'var(--accent)', animation: 'letterPulse 2.5s ease-in-out infinite', animationDelay: '0.45s' }}>D</span>
        </div>
        <div style={{ fontSize: '28px', color: 'var(--muted)', fontWeight: 300 }}>+</div>
        <div className="hero-eq-word" style={{ fontSize: 'clamp(18px, 3vw, 32px)', fontWeight: 700, letterSpacing: '0.15em' }}>
          <span style={{ color: 'var(--accent)', animation: 'letterPulse 2.5s ease-in-out infinite', animationDelay: '0.6s' }}>M</span>
          <span style={{ color: 'var(--accent)', animation: 'letterPulse 2.5s ease-in-out infinite', animationDelay: '0.75s' }}>O</span>
          <span style={{ color: 'var(--accent)', animation: 'letterPulse 2.5s ease-in-out infinite', animationDelay: '0.9s' }}>R</span>
          <span style={{ color: 'var(--accent)', animation: 'letterPulse 2.5s ease-in-out infinite', animationDelay: '1.05s' }}>E</span>
        </div>
        <div style={{ fontSize: '28px', color: 'var(--muted)', fontWeight: 300 }}>=</div>
        <div className="hero-eq-word" style={{ fontSize: 'clamp(18px, 3vw, 32px)', fontWeight: 700, letterSpacing: '0.15em' }}>
          <span style={{ color: 'var(--teal)', animation: 'letterPulse 2.5s ease-in-out infinite', animationDelay: '1.2s' }}>M</span>
          <span style={{ color: 'var(--teal)', animation: 'letterPulse 2.5s ease-in-out infinite', animationDelay: '1.35s' }}>O</span>
          <span style={{ color: 'var(--teal)', animation: 'letterPulse 2.5s ease-in-out infinite', animationDelay: '1.5s' }}>N</span>
          <span style={{ color: 'var(--teal)', animation: 'letterPulse 2.5s ease-in-out infinite', animationDelay: '1.65s' }}>E</span>
          <span style={{ color: 'var(--teal)', animation: 'letterPulse 2.5s ease-in-out infinite', animationDelay: '1.8s' }}>Y</span>
        </div>
      </div>

      <div className="scroll-hint" style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '10px',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: 'var(--muted)',
        animation: 'fadeIn 1s ease 1.5s forwards',
        opacity: 0
      }}>
        <div style={{
          width: '1px',
          height: '40px',
          background: 'linear-gradient(to bottom, var(--accent), transparent)',
          animation: 'scrollDrop 1.5s ease-in-out infinite'
        }}></div>
        <span>Scroll</span>
      </div>
      
      <style>{`
        .btn-primary:hover { background: var(--accent2); transform: translateY(-2px); }
        .btn-ghost:hover { color: var(--text); border-color: var(--text); }
      `}</style>
    </section>
  );
};

export default Hero;
