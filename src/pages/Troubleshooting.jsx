import { useMemo, useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import StarButton from '../components/StarButton.jsx';
import { troubles, troubleCategories } from '../data/troubleshooting.js';

export default function Troubleshooting() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('All');
  const [open, setOpen] = useState(() => new Set());

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return troubles.filter((t) => {
      if (active !== 'All' && t.category !== active) return false;
      if (!q) return true;
      return (
        t.symptom.toLowerCase().includes(q) ||
        t.causes.some((c) => c.toLowerCase().includes(q)) ||
        t.fixes.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [query, active]);

  const toggle = (id) => {
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <>
      <header className="page-header">
        <h1>🩺 Troubleshooting</h1>
        <p>Common DaVinci problems with their cause and fix. Click any card to expand.</p>
      </header>

      <SearchBar value={query} onChange={setQuery} placeholder="Search a symptom (e.g. red frames, no audio, stuck render)…" />

      <div className="chip-row no-print">
        {['All', ...troubleCategories].map((c) => (
          <button
            key={c}
            className={`filter-chip ${active === c ? 'active' : ''}`}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ color: 'var(--text-muted)' }}>No problems match your search. Lucky you.</p>
      )}

      <div className="trouble-list">
        {filtered.map((t) => {
          const isOpen = open.has(t.id);
          return (
            <article key={t.id} className={`trouble-card ${isOpen ? 'open' : ''}`}>
              <button className="trouble-head" onClick={() => toggle(t.id)} aria-expanded={isOpen}>
                <span className="trouble-icon">⚠️</span>
                <span className="trouble-symptom">{t.symptom}</span>
                <span className={`glossary-tag tag-${t.category.toLowerCase()}`}>{t.category}</span>
                <StarButton size="sm" bookmark={{ id: `t-${t.id}`, type: 'trouble', label: t.symptom, meta: { category: t.category } }} />
                <span className="folder-chevron" style={{ marginRight: 0 }}>{isOpen ? '−' : '+'}</span>
              </button>

              {isOpen && (
                <div className="trouble-body">
                  <div className="trouble-block">
                    <h4>🔍 Likely causes</h4>
                    <ul>{t.causes.map((c, i) => <li key={i}>{c}</li>)}</ul>
                  </div>
                  <div className="trouble-block">
                    <h4>🛠️ How to fix</h4>
                    <ol>{t.fixes.map((f, i) => <li key={i}>{f}</li>)}</ol>
                  </div>
                  {t.tip && (
                    <div className="tip"><strong>Pro tip:</strong> {t.tip}</div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
