import { useState, useEffect } from 'react';
import { pageTours } from '../data/pageTours.js';

// Vite serves /public assets at the root. We use the import.meta.env.BASE_URL so
// it works on GitHub Pages too (where the base path is the repo name).
const BASE = import.meta.env.BASE_URL || '/';

export default function PageTours() {
  const [activeId, setActiveId] = useState(pageTours[0].id);
  const [hoverZone, setHoverZone] = useState(null);
  const [showLabels, setShowLabels] = useState(true);
  const [imgOk, setImgOk] = useState({}); // id -> true/false

  const tour = pageTours.find((t) => t.id === activeId);
  const screenshotUrl = tour.screenshot ? BASE + tour.screenshot : null;
  const hasImage = screenshotUrl && imgOk[tour.id] !== false;

  // Probe the screenshot once per tour
  useEffect(() => {
    if (!tour.screenshot) return;
    if (imgOk[tour.id] !== undefined) return;
    const img = new Image();
    img.onload  = () => setImgOk((s) => ({ ...s, [tour.id]: true }));
    img.onerror = () => setImgOk((s) => ({ ...s, [tour.id]: false }));
    img.src = screenshotUrl;
  }, [tour.id, tour.screenshot, screenshotUrl, imgOk]);

  return (
    <>
      <header className="page-header">
        <h1>🗺️ Page Tours</h1>
        <p>Where is everything? An annotated tour of each DaVinci page — hover the zones to learn what they do.</p>
      </header>

      <div className="tour-tabs">
        {pageTours.map((t) => (
          <button
            key={t.id}
            className={`tour-tab ${activeId === t.id ? 'active' : ''}`}
            onClick={() => { setActiveId(t.id); setHoverZone(null); }}
            style={activeId === t.id ? { borderColor: t.color, color: t.color } : {}}
          >
            <span style={{ marginRight: 6 }}>{t.icon}</span>{t.name}
          </button>
        ))}
      </div>

      <div className="tour-card" style={{ borderTop: `3px solid ${tour.color}` }}>
        <div className="tour-intro">
          <h2 style={{ marginTop: 0 }}>{tour.icon} {tour.name} page</h2>
          <p>{tour.intro}</p>
        </div>

        <div className="tour-toolbar">
          <label className="tour-toggle">
            <input
              type="checkbox"
              checked={showLabels}
              onChange={(e) => setShowLabels(e.target.checked)}
            />
            Show zone labels
          </label>
          {!hasImage && tour.screenshot && imgOk[tour.id] === false && (
            <span className="tour-hint">
              Drop a screenshot at <code>public/{tour.screenshot}</code> to use a real image.
            </span>
          )}
        </div>

        <div className="tour-layout">
          <div
            className={`tour-canvas ${hasImage ? 'has-image' : ''}`}
            style={hasImage ? { backgroundImage: `url("${screenshotUrl}")` } : {}}
          >
            {tour.zones.map((z, i) => {
              const isHover = hoverZone === i;
              return (
                <div
                  key={i}
                  className={`tour-zone ${isHover ? 'hover' : ''} ${hasImage ? 'on-image' : ''} ${!showLabels ? 'minimal' : ''}`}
                  style={{
                    left: `${(z.x / 10) * 100}%`,
                    top:  `${(z.y / 10) * 100}%`,
                    width:  `${(z.w / 10) * 100}%`,
                    height: `${(z.h / 10) * 100}%`,
                    borderColor: tour.color,
                    background: hasImage
                      ? (isHover ? `color-mix(in srgb, ${tour.color} 35%, transparent)` : 'transparent')
                      : (isHover ? tour.color : `color-mix(in srgb, ${tour.color} 12%, transparent)`),
                    color: (!hasImage && isHover) ? '#fff' : 'var(--text)',
                  }}
                  onMouseEnter={() => setHoverZone(i)}
                  onMouseLeave={() => setHoverZone(null)}
                  onFocus={() => setHoverZone(i)}
                  tabIndex={0}
                  aria-label={`${z.name}: ${z.desc}`}
                >
                  <span className="tour-zone-num" style={{ background: tour.color }}>{i + 1}</span>
                  {showLabels && <span className="tour-zone-name">{z.name}</span>}
                </div>
              );
            })}
          </div>

          <aside className="tour-side">
            <h4>{hoverZone !== null ? `${hoverZone + 1}. ${tour.zones[hoverZone].name}` : 'Hover a zone →'}</h4>
            <p>{hoverZone !== null ? tour.zones[hoverZone].desc : 'Move your mouse over any rectangle on the screenshot to learn what that panel does.'}</p>
            {hoverZone === null && (
              <ol className="tour-zone-mini">
                {tour.zones.map((z, i) => (
                  <li key={i} onMouseEnter={() => setHoverZone(i)}>
                    <span className="tour-zone-num sm" style={{ background: tour.color }}>{i + 1}</span>
                    {z.name}
                  </li>
                ))}
              </ol>
            )}
          </aside>
        </div>

        <div className="tour-meta">
          <div className="tour-meta-block">
            <h4>⌨️ Key shortcuts</h4>
            <ul>{tour.keyShortcuts.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
          <div className="tour-meta-block">
            <h4>⚠️ Common student mistakes</h4>
            <ul>{tour.studentMistakes.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
        </div>
      </div>

      <div className="tip">
        <strong>Add your own screenshots:</strong> Drop PNG or JPG files into{' '}
        <code>public/page-screens/</code> using these exact names:{' '}
        <code>media.png</code>, <code>cut.png</code>, <code>edit.png</code>,{' '}
        <code>fusion.png</code>, <code>color.png</code>, <code>fairlight.png</code>,{' '}
        <code>deliver.png</code>. They'll appear automatically — no rebuild needed in dev.
      </div>
    </>
  );
}
