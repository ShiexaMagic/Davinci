import { useState } from 'react';
import {
  folders,
  workflowSteps,
  goldenRules,
  mediaPoolBins,
  folderTreeText,
} from '../data/folders.js';

function CopyButton({ text, label = 'Copy tree' }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="btn"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard might be blocked */
        }
      }}
    >
      {copied ? '✓ Copied' : label}
    </button>
  );
}

function FolderCard({ folder, isOpen, onToggle }) {
  return (
    <div
      className={`folder-card ${isOpen ? 'open' : ''}`}
      style={{ '--folder-color': folder.color }}
    >
      <button
        className="folder-card-head"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="folder-tab" />
        <span className="folder-icon">{folder.icon}</span>
        <span className="folder-num">{folder.id}</span>
        <span className="folder-name">{folder.name.replace(/^\d+_/, '')}</span>
        <span className="folder-short">{folder.short}</span>
        <span className="folder-chevron">{isOpen ? '−' : '+'}</span>
      </button>

      {isOpen && (
        <div className="folder-card-body">
          {folder.children && (
            <div className="folder-children">
              {folder.children.map((c) => (
                <span key={c} className="child-pill">📁 {c}</span>
              ))}
            </div>
          )}

          <div className="do-dont">
            <div className="do">
              <h4>✅ Put here</h4>
              <ul>
                {folder.do.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            </div>
            <div className="dont">
              <h4>🚫 Avoid</h4>
              <ul>
                {folder.dont.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            </div>
          </div>

          <div className="naming-example">
            <span className="naming-label">Example name:</span>
            <code>{folder.naming}</code>
          </div>
        </div>
      )}
    </div>
  );
}

export default function FolderStructure() {
  const [open, setOpen] = useState(() => new Set(['02', '09']));

  const toggle = (id) => {
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const allOpen = open.size === folders.length;
  const expandAll = () => setOpen(new Set(folders.map((f) => f.id)));
  const collapseAll = () => setOpen(new Set());

  return (
    <>
      <header className="page-header">
        <h1>📁 Folder Structure</h1>
        <p>Click any folder to see what belongs inside, what to avoid, and how to name files.</p>
      </header>

      {/* WORKFLOW STRIP */}
      <section className="workflow">
        <div className="workflow-track">
          {workflowSteps.map((s, i) => (
            <div key={s.title} className="workflow-step">
              <div className="workflow-icon">{s.icon}</div>
              <div className="workflow-title">{s.title}</div>
              <div className="workflow-desc">{s.desc}</div>
              {i < workflowSteps.length - 1 && <div className="workflow-arrow">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* GOLDEN RULES */}
      <section className="rules-grid">
        {goldenRules.map((r) => (
          <div key={r.text} className="rule-chip">
            <span className="rule-icon">{r.icon}</span>
            <span>{r.text}</span>
          </div>
        ))}
      </section>

      {/* INTERACTIVE FOLDER STACK */}
      <div className="folders-toolbar no-print">
        <h2 style={{ border: 'none', margin: 0, padding: 0 }}>Project folders</h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn" onClick={allOpen ? collapseAll : expandAll}>
            {allOpen ? 'Collapse all' : 'Expand all'}
          </button>
          <CopyButton text={folderTreeText} />
        </div>
      </div>

      <div className="folder-stack">
        {folders.map((f) => (
          <FolderCard
            key={f.id}
            folder={f}
            isOpen={open.has(f.id)}
            onToggle={() => toggle(f.id)}
          />
        ))}
      </div>

      {/* MEDIA POOL MIRROR */}
      <h2 style={{ marginTop: '2.5rem' }}>Mirror it inside Resolve · Media Pool</h2>
      <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
        Right-click in the Media Pool → <em>New Bin</em>. Recreate this so the project mirrors the disk.
      </p>
      <div className="bin-list">
        {mediaPoolBins.map((b) => (
          <div
            key={b.name}
            className="bin-row"
            style={{ paddingLeft: `${b.depth * 1.5 + 0.75}rem` }}
          >
            <span className="bin-elbow" aria-hidden="true">
              {b.depth === 0 ? '' : '└─'}
            </span>
            <span className="bin-icon">{b.icon}</span>
            <span className="bin-name">{b.name}</span>
          </div>
        ))}
      </div>

      {/* NAMING CONVENTIONS */}
      <h2>Naming conventions</h2>
      <div className="naming-grid">
        <div className="naming-card">
          <div className="naming-bad">my final video FINAL (2)(1).mov</div>
          <div className="naming-good">Project_v07_FINAL_1080p.mp4</div>
          <p>No spaces, no duplicates, always versioned.</p>
        </div>
        <div className="naming-card">
          <div className="naming-bad">interview clip new.mov</div>
          <div className="naming-good">2026-05-15_Interview_JaneDoe_T02.mov</div>
          <p>Date <code>YYYY-MM-DD</code> + scene + take.</p>
        </div>
        <div className="naming-card">
          <div className="naming-bad">song.mp3</div>
          <div className="naming-good">Music_Epidemic_Sunrise_Loop.mp3</div>
          <p>Source + title + role helps when searching the Media Pool.</p>
        </div>
      </div>
    </>
  );
}
