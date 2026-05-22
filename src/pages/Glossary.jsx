import { useMemo, useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import StarButton from '../components/StarButton.jsx';
import { glossary, glossaryCategories } from '../data/glossary.js';

export default function Glossary() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossary.filter((g) => {
      if (active !== 'All' && g.category !== active) return false;
      if (!q) return true;
      return (
        g.term.toLowerCase().includes(q) ||
        g.def.toLowerCase().includes(q)
      );
    });
  }, [query, active]);

  // Group filtered results by first letter for an A-Z layout.
  const grouped = useMemo(() => {
    const map = new Map();
    for (const item of filtered) {
      const letter = item.term[0].toUpperCase();
      if (!map.has(letter)) map.set(letter, []);
      map.get(letter).push(item);
    }
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [filtered]);

  return (
    <>
      <header className="page-header">
        <h1>📖 Glossary</h1>
        <p>Plain-English definitions for the terms students get stuck on.</p>
      </header>

      <SearchBar value={query} onChange={setQuery} placeholder="Search terms (e.g. node, ripple, LUT, bus)…" />

      <div className="chip-row no-print">
        {['All', ...glossaryCategories].map((c) => (
          <button
            key={c}
            className={`filter-chip ${active === c ? 'active' : ''}`}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {grouped.length === 0 && (
        <p style={{ color: 'var(--text-muted)' }}>No terms match your search.</p>
      )}

      {grouped.map(([letter, items]) => (
        <section key={letter} className="glossary-section">
          <div className="glossary-letter">{letter}</div>
          <div className="glossary-list">
            {items.map((item) => (
              <div key={item.term} className="glossary-item">
                <div className="glossary-head">
                  <StarButton size="sm" bookmark={{ id: `g-${item.term}`, type: 'glossary', label: item.term, meta: { def: item.def, category: item.category } }} />
                  <span className="glossary-term">{item.term}</span>
                  <span className={`glossary-tag tag-${item.category.toLowerCase()}`}>{item.category}</span>
                </div>
                <p>{item.def}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
