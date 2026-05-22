import ShortcutTable from '../components/ShortcutTable.jsx';
import { shortcutGroups } from '../data/shortcuts.js';
import { useOS } from '../context/OSContext.jsx';

// Curated subset for the printable cheat sheet — the must-know shortcuts.
const ESSENTIALS = {
  'page-nav':     ['Shift+3', 'Shift+5', 'Shift+6', 'Shift+7'],
  file:           ['Cmd+S', 'Shift+Cmd+S', 'Cmd+N', 'Shift+Cmd+N'],
  'timeline-nav': ['Up', 'Down', 'Left', 'Right', 'Home', 'End'],
  marking:        ['I', 'O', 'X', 'M', 'Alt+I', 'Alt+O'],
  playback:       ['Space', 'J', 'K', 'L', 'Shift+J', 'Shift+L', 'Cmd+/'],
  editing:        ['A', 'T', 'B', 'Cmd+B', 'N', 'D', 'Backspace', 'Cmd+\\', 'Alt+\\', ',', '.'],
  effects:        ['Cmd+T', 'Cmd+R', 'Cmd+[', '[', ']'],
  general:        ['Cmd+Z', 'Shift+Cmd+Z', 'Cmd+C', 'Cmd+V', 'Cmd+A', 'Shift+Delete'],
};

export default function CheatSheet() {
  const { os } = useOS();

  const sections = shortcutGroups
    .filter((g) => ESSENTIALS[g.id])
    .map((g) => ({
      ...g,
      shortcuts: g.shortcuts.filter((s) => ESSENTIALS[g.id].includes(s.combo)),
    }));

  return (
    <>
      <header className="page-header no-print">
        <h1>🖨️ Printable Cheat Sheet</h1>
        <p>
          The essentials on one page. Press <code>Ctrl/Cmd + P</code> to print or save as PDF.
          Currently showing <strong>{os === 'mac' ? 'macOS' : 'Windows'}</strong> — change via the top toggle before printing.
        </p>
        <button className="btn primary" onClick={() => window.print()} style={{ marginTop: '0.5rem' }}>
          Print this page
        </button>
      </header>

      <div style={{ marginBottom: '1rem' }}>
        <h1 style={{ margin: 0 }}>DaVinci Resolve · Cheat Sheet</h1>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>
          {os === 'mac' ? 'macOS' : 'Windows'} shortcuts · davinci-workshop-guide
        </p>
      </div>

      {sections.map((g) => (
        <section key={g.id} className="shortcut-group">
          <h2>{g.title}</h2>
          <ShortcutTable items={g.shortcuts} />
        </section>
      ))}
    </>
  );
}
