import React, { useState } from 'react';
import { useSolver, ALGORITHMS, PRESETS, wordToNum } from '../../hooks/useSolver';

const Solver = () => {
  const {
    words,
    resultWord,
    setResultWord,
    selectedAlgo,
    setSelectedAlgo,
    solutions,
    status,
    solve,
    loadPreset,
    addWord,
    removeWord,
    updateWord,
    clearResults
  } = useSolver();

  const [solIdx, setSolIdx] = useState(0);

  const handleSolve = () => {
    setSolIdx(0);
    solve();
  };

  const currentSolution = solutions[solIdx];

  return (
    <section id="solver" style={{
      position: 'relative',
      zIndex: 1,
      padding: '8rem 2rem',
      maxWidth: '1100px',
      margin: '0 auto'
    }}>
      <p className="section-tag reveal">Interactive Solver</p>
      <h2 style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 'clamp(48px, 6vw, 80px)',
        lineHeight: 0.95,
        marginBottom: '1rem'
      }} className="reveal">Build &<br/>Solve.</h2>
      <p style={{
        fontSize: '15px',
        color: 'var(--muted2)',
        marginBottom: '4rem',
        maxWidth: '480px'
      }} className="reveal">Enter any puzzle or pick a classic. The engine will find all valid digit assignments.</p>

      <div className="solver-card reveal" style={{
        background: 'var(--bg2)',
        border: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Top Gradient Border */}
        <div style={{
          position: 'absolute',
          top: '-1px', left: 0, right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, transparent, var(--accent), transparent)'
        }}></div>

        <div className="solver-top" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 0,
          borderBottom: '1px solid var(--border)'
        }}>
          {/* LEFT: Input */}
          <div className="solver-left" style={{ padding: '2.5rem', borderRight: '1px solid var(--border)' }}>
            <div className="panel-label">Puzzle Input</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
              {words.map((w, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '18px',
                    color: 'var(--muted)',
                    width: '24px',
                    textAlign: 'center',
                    flexShrink: 0
                  }}>{i === 0 ? '\u00A0' : '+'}</div>
                  <input
                    className="word-field"
                    maxLength={10}
                    placeholder={`WORD ${i + 1}`}
                    value={w}
                    onChange={(e) => updateWord(i, e.target.value)}
                    style={{
                      flex: 1,
                      background: 'var(--bg)',
                      border: '1px solid var(--border2)',
                      color: 'var(--accent)',
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: '20px',
                      fontWeight: 700,
                      letterSpacing: '0.15em',
                      padding: '12px 16px',
                      textTransform: 'uppercase',
                      outline: 'none',
                      width: '100%'
                    }}
                  />
                  {words.length > 1 ? (
                    <button
                      onClick={() => removeWord(i)}
                      style={{
                        background: 'transparent',
                        border: '1px solid var(--border)',
                        color: 'var(--muted)',
                        width: '32px', height: '32px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'all 0.2s'
                      }}
                      className="remove-btn"
                    >×</button>
                  ) : <div style={{ width: '32px' }}></div>}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
              <div style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '18px',
                color: 'var(--muted)',
                width: '24px',
                textAlign: 'center',
                flexShrink: 0
              }}>=</div>
              <input
                className="result-field"
                maxLength={10}
                placeholder="RESULT"
                value={resultWord}
                onChange={(e) => setResultWord(e.target.value)}
                style={{
                  flex: 1,
                  background: 'var(--bg)',
                  border: '1px solid rgba(46,232,192,0.3)',
                  color: 'var(--teal)',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '20px',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  padding: '12px 16px',
                  textTransform: 'uppercase',
                  outline: 'none',
                  transition: 'all 0.2s'
                }}
              />
            </div>

            <button
              className="add-word-btn"
              onClick={addWord}
              style={{
                background: 'transparent',
                border: '1px dashed var(--border2)',
                color: 'var(--muted)',
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '10px 16px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                width: '100%',
                marginTop: '8px'
              }}
            >+ Add another word</button>
          </div>

          {/* RIGHT: Presets + Algorithm */}
          <div className="solver-right" style={{ padding: '2.5rem', background: 'var(--bg3)' }}>
            <div className="panel-label">Quick Presets</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '1.5rem' }}>
              {PRESETS.map((p, i) => (
                <button
                  key={i}
                  className={`preset-chip ${words.join('+') === p.words.join('+') && resultWord === p.result ? 'active' : ''}`}
                  onClick={() => loadPreset(i)}
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '10px',
                    letterSpacing: '0.05em',
                    padding: '9px 10px',
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    color: 'var(--muted2)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    textAlign: 'center',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                >{p.words.join('+')}={p.result}</button>
              ))}
            </div>

            <div className="panel-label" style={{ marginTop: '1.5rem' }}>Algorithm</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '1.5rem' }}>
              {ALGORITHMS.map((algo) => (
                <button
                  key={algo.id}
                  className={`algo-btn ${selectedAlgo === algo.id ? 'active' : ''}`}
                  onClick={() => setSelectedAlgo(algo.id)}
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '9px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '10px 8px',
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    color: 'var(--muted)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    textAlign: 'center'
                  }}
                >{algo.name}</button>
              ))}
            </div>

            <div style={{
              marginTop: '1.5rem',
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '13px',
              color: 'var(--muted2)',
              padding: '12px',
              border: '1px solid var(--border)',
              background: 'var(--bg)',
              letterSpacing: '0.08em'
            }}>
              {words.filter(w => w).join(' + ') || '?'} = {resultWord || '?'}
            </div>
          </div>
        </div>

        <div style={{ padding: '1.5rem 2.5rem', borderBottom: '1px solid var(--border)' }}>
          <button
            className="solve-btn"
            onClick={handleSolve}
            disabled={status?.type === 'thinking'}
            style={{
              width: '100%',
              padding: '18px',
              background: 'var(--accent)',
              border: 'none',
              color: 'var(--bg)',
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '22px',
              letterSpacing: '0.15em',
              cursor: 'pointer',
              transition: 'all 0.2s',
              position: 'relative',
              overflow: 'hidden'
            }}
          >SOLVE PUZZLE</button>
        </div>

        {/* RESULT PANEL */}
        <div className="result-panel" style={{ padding: '2.5rem', borderTop: '1px solid var(--border)', minHeight: '220px' }}>
          {!status && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '140px', gap: '12px', color: 'var(--muted)' }}>
              <div style={{ width: '40px', height: '40px', border: '1px solid var(--border2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontFamily: "'IBM Plex Mono', monospace" }}>?</div>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Awaiting input</span>
            </div>
          )}

          {status && (
            <div className="sol-body">
              <div className={`status-box ${status.type}`} style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '11px',
                letterSpacing: '0.05em',
                padding: '10px 14px',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                borderLeft: '2px solid'
              }}>
                {status.type === 'thinking' && <div className="spinner"></div>}
                <span>
                  {status.message}
                  {status.type === 'success' && (
                    <> &nbsp;|&nbsp; Nodes: <strong>{status.nodes?.toLocaleString()}</strong> &nbsp;|&nbsp; Time: <strong>{status.time}s</strong></>
                  )}
                </span>
              </div>

              {status.type === 'success' && currentSolution && (
                <>
                  <div className="sol-mapping" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '2rem' }}>
                    {Object.entries(currentSolution).sort().map(([l, d], i) => (
                      <div key={l} className="sol-cell" style={{ animationDelay: `${i * 0.04}s` }}>
                        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '22px', color: 'var(--accent)', lineHeight: 1 }}>{l}</div>
                        <div style={{ fontSize: '9px', color: 'var(--muted)', fontFamily: "'IBM Plex Mono', monospace" }}>↓</div>
                        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '20px', fontWeight: 700, color: 'var(--text)', lineHeight: 1 }}>{d}</div>
                      </div>
                    ))}
                  </div>

                  <div className="sol-verify" style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '13px', border: '1px solid var(--border)', background: 'var(--bg)', padding: '1rem 1.5rem', marginBottom: '1rem' }}>
                    {words.map((w, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', borderBottom: '1px solid var(--border)', gap: '12px' }}>
                        <span style={{ color: 'var(--muted2)', fontSize: '12px' }}>{i > 0 ? '+ ' : '\u00A0 '}{w}</span>
                        <span style={{ color: 'var(--text)', fontSize: '14px', fontWeight: 500 }}>{wordToNum(w, currentSolution).toLocaleString()}</span>
                      </div>
                    ))}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', gap: '12px' }}>
                      <span style={{ color: 'var(--muted2)', fontSize: '12px' }}>= {resultWord}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ color: 'var(--teal)', fontSize: '15px', fontWeight: 700 }}>{wordToNum(resultWord, currentSolution).toLocaleString()}</span>
                        <span style={{ color: 'var(--accent)', fontSize: '14px' }}>✓</span>
                      </span>
                    </div>
                  </div>

                  {solutions.length > 1 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '1rem' }}>
                      <button
                        className="sol-nav-btn"
                        disabled={solIdx === 0}
                        onClick={() => setSolIdx(solIdx - 1)}
                        style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '7px 16px', background: 'transparent', border: '1px solid var(--border2)', color: 'var(--muted2)', cursor: 'pointer', transition: 'all 0.2s' }}
                      >Prev</button>
                      <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '11px', color: 'var(--muted)' }}>{solIdx + 1} / {solutions.length}</span>
                      <button
                        className="sol-nav-btn"
                        disabled={solIdx === solutions.length - 1}
                        onClick={() => setSolIdx(solIdx + 1)}
                        style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '7px 16px', background: 'transparent', border: '1px solid var(--border2)', color: 'var(--muted2)', cursor: 'pointer', transition: 'all 0.2s' }}
                      >Next</button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .panel-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .panel-label::before {
          content: '';
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--accent);
        }
        .word-field:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(200,241,53,0.08); }
        .remove-btn:hover { border-color: var(--red); color: var(--red); }
        .result-field:focus { border-color: var(--teal); box-shadow: 0 0 0 3px rgba(46,232,192,0.08); }
        .add-word-btn:hover { border-color: var(--accent); color: var(--accent); }
        .preset-chip:hover, .preset-chip.active { border-color: var(--accent); color: var(--accent); background: rgba(200,241,53,0.05); }
        .algo-btn:hover { border-color: var(--border2); color: var(--muted2); }
        .algo-btn.active { border-color: var(--accent); color: var(--accent); background: rgba(200,241,53,0.06); }
        .solve-btn:hover { background: var(--accent2); transform: translateY(-1px); }
        .solve-btn:disabled { background: var(--bg3); color: var(--muted); cursor: not-allowed; transform: none; }
        .sol-cell {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 12px 10px;
          border: 1px solid var(--border);
          background: var(--bg);
          min-width: 56px;
          animation: popCell 0.3s cubic-bezier(0.34,1.56,0.64,1) backwards;
        }
        .sol-nav-btn:hover:not(:disabled) { border-color: var(--accent); color: var(--accent); }
        .sol-nav-btn:disabled { opacity: 0.3; cursor: not-allowed; }
        .status-box.thinking { border-color: var(--accent); background: rgba(200,241,53,0.05); color: var(--accent); }
        .status-box.success  { border-color: var(--teal);   background: rgba(46,232,192,0.05);  color: var(--teal); }
        .status-box.error    { border-color: var(--red);    background: rgba(255,77,77,0.05);   color: var(--red); }
        
        @media (max-width: 900px) {
          .solver-top { grid-template-columns: 1fr !important; }
          .solver-left { border-right: none !important; border-bottom: 1px solid var(--border); }
        }
      `}</style>
    </section>
  );
};

export default Solver;
