import { useState, useMemo } from 'react';
import { keyboardRows, keyFunctions, categoryMeta } from '../data/keyboardMap.js';

const UNIT = 44; // px per 1u key
const GAP = 4;

export default function KeyboardMap() {
  const [activeCat, setActiveCat] = useState('all');
  const [hover, setHover] = useState(null);

  const visibleKeys = useMemo(() => {
    if (activeCat === 'all') return keyFunctions;
    const out = {};
    for (const [k, v] of Object.entries(keyFunctions)) {
      if (v.cat === activeCat) out[k] = v;
    }
    return out;
  }, [activeCat]);

  return (
    <>
      <header className="page-header">
        <h1>⌨️ Visual Keyboard Map</h1>
        <p>Hover any highlighted key to see what it does. Filter by group below.</p>
      </header>

      <div className="chip-row">
        <button className={`filter-chip ${activeCat === 'all' ? 'active' : ''}`} onClick={() => setActiveCat('all')}>All</button>
        {Object.entries(categoryMeta).map(([k, m]) => (
          <button
            key={k}
            className={`filter-chip ${activeCat === k ? 'active' : ''}`}
            onClick={() => setActiveCat(k)}
            style={activeCat === k ? { background: m.color, borderColor: m.color, color: '#fff' } : { color: m.color, borderColor: m.color }}
          >
            <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: m.color, marginRight: 6 }} />
            {m.label}
          </button>
        ))}
      </div>

      <div className="kbmap-wrap">
        <div className="kbmap">
          {keyboardRows.map((row, ri) => (
            <div key={ri} className="kbmap-row">
              {row.map((cell, ci) => {
                if (cell.spacer) {
                  return <div key={ci} style={{ width: cell.spacer * UNIT }} />;
                }
                const w = (cell.w || 1) * UNIT + ((cell.w || 1) - 1) * GAP;
                const fn = visibleKeys[cell.k];
                const meta = fn ? categoryMeta[fn.cat] : null;
                const active = !!fn;
                return (
                  <button
                    key={ci}
                    className={`kbmap-key ${active ? 'active' : ''}`}
                    style={{
                      width: w,
                      ...(active && {
                        background: meta.color,
                        borderColor: meta.color,
                        color: '#fff',
                      }),
                    }}
                    onMouseEnter={() => active && setHover({ k: cell.k, ...fn, color: meta.color, label: meta.label })}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => active && setHover({ k: cell.k, ...fn, color: meta.color, label: meta.label })}
                    title={active ? fn.desc : ''}
                  >
                    {cell.label || cell.k}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="kbmap-info">
        {hover ? (
          <>
            <span className="kbd" style={{ background: hover.color, color: '#fff', borderColor: hover.color }}>{hover.k}</span>
            <strong>{hover.desc}</strong>
            <span className="glossary-tag" style={{ marginLeft: 'auto' }}>{hover.label}</span>
          </>
        ) : (
          <span style={{ color: 'var(--text-muted)' }}>Hover a key to see its function.</span>
        )}
      </div>

      <div className="tip">
        <strong>Pro tip:</strong> The <em>JKL</em> keys (Playback) are the heart of editing in DaVinci.
        Tap <code>L</code> twice to play 2× forward, three times for 4×, four times for 8×. <code>K</code> stops, <code>J</code> reverses.
      </div>
    </>
  );
}
