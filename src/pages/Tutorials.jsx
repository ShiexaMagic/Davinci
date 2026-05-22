import { useState } from 'react';
import { tutorials, tutorialOrder } from '../data/tutorials.js';

// Extract YouTube video ID from typical URL forms.
function ytId(url) {
  if (!url) return null;
  const patterns = [
    /youtu\.be\/([\w-]{11})/,
    /youtube\.com\/watch\?v=([\w-]{11})/,
    /youtube\.com\/embed\/([\w-]{11})/,
    /youtube\.com\/shorts\/([\w-]{11})/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}

function TutorialCard({ t }) {
  const id = ytId(t.url);
  const [playing, setPlaying] = useState(false);

  return (
    <article className="tut-item-v2">
      {id ? (
        <div className="tut-thumb" onClick={() => setPlaying(true)}>
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
              title={t.title}
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              <img
                src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
                alt=""
                loading="lazy"
              />
              <button className="tut-play" aria-label={`Play: ${t.title}`}>▶</button>
            </>
          )}
        </div>
      ) : (
        <a href={t.url} target="_blank" rel="noopener noreferrer" className="tut-thumb tut-thumb-link">
          <span style={{ fontSize: '2rem' }}>🔗</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>External link</span>
        </a>
      )}

      <div className="tut-body">
        <a href={t.url} target="_blank" rel="noopener noreferrer" className="tut-title-link">{t.title}</a>
        <div className="tut-meta">by {t.author}</div>
        <div className="tut-desc">{t.description}</div>
        <div style={{ marginTop: '0.4rem' }}>
          {t.tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Tutorials() {
  return (
    <>
      <header className="page-header">
        <h1>🎓 Tutorials</h1>
        <p>Hand-picked free resources, ordered from absolute beginner to advanced pro topics.</p>
      </header>

      {tutorialOrder.map(({ key, label, emoji }) => (
        <section key={key} className="tut-level">
          <h2>{emoji} {label}</h2>
          <div className="tut-list-v2">
            {tutorials[key].map((t) => <TutorialCard key={t.url} t={t} />)}
          </div>
        </section>
      ))}

      <div className="tip">
        <strong>Tip:</strong> Add your own workshop materials by editing <code>src/data/tutorials.js</code> —
        each entry just needs a title, author, URL, description and tags.
      </div>
    </>
  );
}
