import { useState } from 'react';
import { renderPresets } from '../data/renderPresets.js';

export default function RenderPresets() {
  const [activeId, setActiveId] = useState(renderPresets[0].id);
  const [copied, setCopied] = useState(false);

  const preset = renderPresets.find((p) => p.id === activeId);

  function copy() {
    const text = [
      `${preset.name}`,
      `Purpose: ${preset.purpose}`,
      '',
      ...Object.entries(preset.settings).map(([k, v]) => `${k}: ${v}`),
      '',
      'Notes:',
      ...preset.notes.map((n) => `- ${n.replace(/<[^>]+>/g, '')}`),
    ].join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <>
      <header className="page-header">
        <h1>📤 Render Preset Picker</h1>
        <p>Pick what you're delivering — get the exact Deliver-page settings to type in.</p>
      </header>

      <div className="preset-grid">
        <aside className="preset-list">
          {renderPresets.map((p) => (
            <button
              key={p.id}
              className={`preset-item ${activeId === p.id ? 'active' : ''}`}
              onClick={() => setActiveId(p.id)}
              style={activeId === p.id ? { borderColor: p.color, background: `color-mix(in srgb, ${p.color} 8%, transparent)` } : {}}
            >
              <span className="preset-icon" style={{ color: p.color }}>{p.icon}</span>
              <span>{p.name}</span>
            </button>
          ))}
        </aside>

        <article className="preset-detail" style={{ borderTop: `3px solid ${preset.color}` }}>
          <header className="preset-detail-head">
            <h2 style={{ marginTop: 0 }}>{preset.icon} {preset.name}</h2>
            <button className="btn" onClick={copy}>{copied ? '✓ Copied' : '📋 Copy settings'}</button>
          </header>
          <p style={{ color: 'var(--text-muted)' }}>{preset.purpose}</p>

          <div className="preset-settings">
            {Object.entries(preset.settings).map(([k, v]) => (
              <div key={k} className="preset-row">
                <span className="preset-key">{k}</span>
                <span className="preset-val">{v}</span>
              </div>
            ))}
          </div>

          <h4 style={{ marginTop: '1.25rem' }}>Notes</h4>
          <ul className="preset-notes">
            {preset.notes.map((n, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: n }} />
            ))}
          </ul>
        </article>
      </div>

      <div className="tip">
        <strong>Where to plug these in:</strong> Deliver page → top-left, click <em>Custom Export</em>.
        Or save your own preset by clicking the ⋯ menu → <em>Save As New Preset</em> after dialing in the values.
      </div>
    </>
  );
}
