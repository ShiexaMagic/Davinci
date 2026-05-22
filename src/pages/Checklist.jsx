import { useEffect, useMemo, useState } from 'react';
import { checklistGroups, allChecklistIds } from '../data/checklist.js';

const STORAGE_KEY = 'checklist-done';

function loadDone() {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

export default function Checklist() {
  const [done, setDone] = useState(loadDone);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...done]));
    } catch { /* storage may be blocked */ }
  }, [done]);

  const toggle = (id) => {
    setDone((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const reset = () => setDone(new Set());
  const completeAll = () => setDone(new Set(allChecklistIds));

  const percent = useMemo(
    () => Math.round((done.size / allChecklistIds.length) * 100),
    [done]
  );

  return (
    <>
      <header className="page-header">
        <h1>✅ Quick-Start Checklist</h1>
        <p>Your first 10 minutes in a new DaVinci Resolve project. Tick steps as you go — progress is saved in your browser.</p>
      </header>

      <div className="progress-card no-print">
        <div className="progress-top">
          <span><strong>{done.size}</strong> / {allChecklistIds.length} steps</span>
          <span className="progress-percent">{percent}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
        <div className="progress-actions">
          <button className="btn" onClick={reset} disabled={done.size === 0}>Reset</button>
          <button className="btn" onClick={completeAll}>Mark all done</button>
          <button className="btn primary" onClick={() => window.print()}>Print</button>
        </div>
      </div>

      {checklistGroups.map((g) => (
        <section key={g.title} className="checklist-group">
          <h2>{g.title}</h2>
          <ul className="checklist">
            {g.steps.map((s) => {
              const isDone = done.has(s.id);
              return (
                <li key={s.id} className={`checklist-item ${isDone ? 'done' : ''}`}>
                  <label>
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={() => toggle(s.id)}
                    />
                    <span className="check-box" aria-hidden="true">{isDone ? '✓' : ''}</span>
                    <span className="check-content">
                      <span className="check-title">{s.title}</span>
                      <span className="check-detail">{s.detail}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
