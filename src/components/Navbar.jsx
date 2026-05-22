import { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle.jsx';
import OSToggle from './OSToggle.jsx';
import { useBookmarks } from '../context/BookmarksContext.jsx';

const primary = [
  { to: '/', label: 'Home', end: true },
  { to: '/folders', label: 'Folders' },
  { to: '/shortcuts', label: 'Shortcuts' },
  { to: '/keyboard-map', label: 'Keyboard Map' },
  { to: '/page-tours', label: 'Page Tours' },
];

const learn = [
  { to: '/glossary', label: '📖 Glossary' },
  { to: '/checklist', label: '✅ Checklist' },
  { to: '/troubleshooting', label: '🩺 Troubleshooting' },
  { to: '/tutorials', label: '🎓 Tutorials' },
];

const practice = [
  { to: '/quiz', label: '🎯 Shortcut Quiz' },
  { to: '/daily', label: '🔥 Daily 5' },
  { to: '/simulator', label: '🧠 Workflow Sim' },
];

const tools = [
  { to: '/cheatsheet', label: '🖨️ Cheat Sheet' },
  { to: '/templates', label: '📦 Project Templates' },
  { to: '/render-presets', label: '📤 Render Presets' },
];

function Dropdown({ label, items }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div className="nav-dropdown" ref={ref}>
      <button className={`nav-dd-btn ${open ? 'open' : ''}`} onClick={() => setOpen((o) => !o)}>
        {label} <span className="nav-dd-caret">⌄</span>
      </button>
      {open && (
        <div className="nav-dd-menu" role="menu">
          {items.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `nav-dd-item ${isActive ? 'active' : ''}`}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const { items } = useBookmarks();
  return (
    <nav className="nav no-print">
      <div className="nav-inner">
        <NavLink to="/" className="nav-brand">
          <span className="dot" />
          DaVinci Workshop
          <span className="nav-brand-sub">TPMM School</span>
        </NavLink>
        <div className="nav-links">
          {primary.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {l.label}
            </NavLink>
          ))}
          <Dropdown label="Learn" items={learn} />
          <Dropdown label="Practice" items={practice} />
          <Dropdown label="Tools" items={tools} />
        </div>
        <div className="nav-spacer" />
        <div className="nav-tools">
          <NavLink to="/bookmarks" className={({ isActive }) => `nav-star ${isActive ? 'active' : ''}`} title="My Cheat Sheet">
            ★ <span className="nav-star-count">{items.length}</span>
          </NavLink>
          <OSToggle />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
