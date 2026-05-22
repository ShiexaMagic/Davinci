import { useMemo, useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import ShortcutTable from '../components/ShortcutTable.jsx';
import { shortcutGroups } from '../data/shortcuts.js';
import { useOS } from '../context/OSContext.jsx';

export default function Shortcuts() {
  const [query, setQuery] = useState('');
  const { os } = useOS();

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return shortcutGroups;
    return shortcutGroups
      .map((g) => ({
        ...g,
        shortcuts: g.shortcuts.filter(
          (s) =>
            s.action.toLowerCase().includes(q) ||
            s.combo.toLowerCase().includes(q) ||
            g.title.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.shortcuts.length > 0);
  }, [query]);

  const total = filteredGroups.reduce((sum, g) => sum + g.shortcuts.length, 0);

  return (
    <>
      <header className="page-header">
        <h1>⌨️ Keyboard Shortcuts</h1>
        <p>
          Showing <strong>{os === 'mac' ? 'macOS' : 'Windows'}</strong> shortcuts.
          Switch using the toggle in the top bar.
        </p>
      </header>

      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search by action or key (e.g. blade, save, ⌘S)…"
      />

      {query && (
        <p style={{ color: 'var(--text-muted)', marginTop: '-0.5rem' }}>
          {total} match{total === 1 ? '' : 'es'} for "<strong>{query}</strong>"
        </p>
      )}

      {filteredGroups.length === 0 && (
        <p style={{ color: 'var(--text-muted)' }}>Nothing matches your search.</p>
      )}

      {filteredGroups.map((g) => (
        <section key={g.id} className="shortcut-group">
          <h2>
            {g.title}
            <span className="count">· {g.shortcuts.length}</span>
          </h2>
          <ShortcutTable items={g.shortcuts} />
        </section>
      ))}
    </>
  );
}
