import { useBookmarks } from '../context/BookmarksContext.jsx';
import KeyboardKey from '../components/KeyboardKey.jsx';
import { Link } from 'react-router-dom';

export default function Bookmarks() {
  const { items, remove, clear } = useBookmarks();

  const groups = {
    shortcut: items.filter((b) => b.type === 'shortcut'),
    glossary: items.filter((b) => b.type === 'glossary'),
    trouble:  items.filter((b) => b.type === 'trouble'),
  };

  const empty = items.length === 0;

  return (
    <>
      <header className="page-header">
        <h1>★ My Cheat Sheet</h1>
        <p>Everything you've starred — your personal reference, saved in this browser.</p>
      </header>

      {empty ? (
        <div className="empty-state">
          <div className="empty-icon">☆</div>
          <h2 style={{ border: 'none', marginTop: 0 }}>Nothing saved yet</h2>
          <p>Click the ☆ next to any shortcut, glossary term, or troubleshooting fix to add it here.</p>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1rem' }}>
            <Link to="/shortcuts" className="btn">Browse shortcuts</Link>
            <Link to="/glossary" className="btn">Browse glossary</Link>
            <Link to="/troubleshooting" className="btn">Browse fixes</Link>
          </div>
        </div>
      ) : (
        <>
          <div className="progress-actions no-print" style={{ marginBottom: '1rem' }}>
            <button className="btn" onClick={() => window.print()}>🖨️ Print</button>
            <button className="btn" onClick={() => { if (confirm('Clear all bookmarks?')) clear(); }}>Clear all</button>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', alignSelf: 'center' }}>
              {items.length} saved
            </span>
          </div>

          {groups.shortcut.length > 0 && (
            <section className="bookmark-section">
              <h2>⌨️ Shortcuts ({groups.shortcut.length})</h2>
              <div className="bookmark-list">
                {groups.shortcut.map((b) => (
                  <div key={b.id} className="bookmark-row">
                    <KeyboardKey combo={Array.isArray(b.meta?.combo) ? b.meta.combo.join('+') : (b.meta?.combo || '')} />
                    <span className="bookmark-label">{b.label}</span>
                    {b.meta?.group && <span className="glossary-tag">{b.meta.group}</span>}
                    <button className="star-btn active sm no-print" onClick={() => remove(b.id)} aria-label="Remove">★</button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {groups.glossary.length > 0 && (
            <section className="bookmark-section">
              <h2>📖 Glossary ({groups.glossary.length})</h2>
              <div className="bookmark-list">
                {groups.glossary.map((b) => (
                  <div key={b.id} className="bookmark-card">
                    <div className="bookmark-card-head">
                      <strong>{b.label}</strong>
                      {b.meta?.category && <span className="glossary-tag">{b.meta.category}</span>}
                      <button className="star-btn active sm no-print" onClick={() => remove(b.id)} aria-label="Remove">★</button>
                    </div>
                    {b.meta?.def && <p>{b.meta.def}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {groups.trouble.length > 0 && (
            <section className="bookmark-section">
              <h2>🩺 Troubleshooting ({groups.trouble.length})</h2>
              <div className="bookmark-list">
                {groups.trouble.map((b) => (
                  <div key={b.id} className="bookmark-row">
                    <span>⚠️</span>
                    <span className="bookmark-label">{b.label}</span>
                    {b.meta?.category && <span className="glossary-tag">{b.meta.category}</span>}
                    <Link to="/troubleshooting" className="btn no-print" style={{ padding: '0.2rem 0.7rem', fontSize: '0.8rem' }}>Open</Link>
                    <button className="star-btn active sm no-print" onClick={() => remove(b.id)} aria-label="Remove">★</button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </>
  );
}
