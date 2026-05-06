import React from 'react';

const StatsBar = () => {
  const stats = [
    { num: '10!', label: 'Max search space' },
    { num: '4', label: 'Algorithms included' },
    { num: '∞', label: 'Possible puzzles' },
    { num: '<1s', label: 'Average solve time' },
  ];

  return (
    <div className="stats-bar reveal" style={{
      position: 'relative',
      zIndex: 1,
      background: 'var(--bg2)',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)'
    }}>
      {stats.map((stat, i) => (
        <div key={i} className="stat-item" style={{
          padding: '2.5rem 2rem',
          borderRight: i < stats.length - 1 ? '1px solid var(--border)' : 'none',
          textAlign: 'center'
        }}>
          <div style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '52px',
            letterSpacing: '0.05em',
            color: 'var(--accent)',
            lineHeight: 1,
            marginBottom: '6px'
          }}>{stat.num}</div>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '10px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--muted)'
          }}>{stat.label}</div>
        </div>
      ))}
      <style>{`
        @media (max-width: 900px) {
          .stats-bar { grid-template-columns: repeat(2, 1fr); }
          .stat-item:nth-child(2) { border-right: none; }
        }
      `}</style>
    </div>
  );
};

export default StatsBar;
