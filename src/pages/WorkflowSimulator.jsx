import { useState, useMemo } from 'react';

const initialClips = [
  { id: 'c1',  name: 'INT_Kitchen_001.mov',     correctBin: 'footage' },
  { id: 'c2',  name: 'EXT_Park_drone_03.mp4',   correctBin: 'footage' },
  { id: 'c3',  name: 'narration_take2.wav',     correctBin: 'audio' },
  { id: 'c4',  name: 'cinematic_pad_loop.mp3',  correctBin: 'audio' },
  { id: 'c5',  name: 'whoosh_sfx_07.wav',       correctBin: 'audio' },
  { id: 'c6',  name: 'logo_intro_4k.mov',       correctBin: 'graphics' },
  { id: 'c7',  name: 'lower_third_blue.png',    correctBin: 'graphics' },
  { id: 'c8',  name: 'rough_cut_v01.drp',       correctBin: 'project' },
  { id: 'c9',  name: 'final_export_v03.mov',    correctBin: 'deliver' },
  { id: 'c10', name: 'mood_board.jpg',          correctBin: 'reference' },
];

const bins = [
  { id: 'footage',   name: '02_FOOTAGE',       icon: '🎬', color: '#0071e3' },
  { id: 'audio',     name: '03_AUDIO',         icon: '🎙️', color: '#34c759' },
  { id: 'graphics',  name: '05_GRAPHICS',      icon: '🎨', color: '#af52de' },
  { id: 'project',   name: '01_PROJECT',       icon: '📁', color: '#ff9500' },
  { id: 'deliver',   name: '07_DELIVERABLES',  icon: '📤', color: '#ff2d55' },
  { id: 'reference', name: '08_REFERENCE',     icon: '🖼️', color: '#5ac8fa' },
];

export default function WorkflowSimulator() {
  const [placed, setPlaced] = useState({}); // clipId -> binId
  const [feedback, setFeedback] = useState(null);
  const [dragId, setDragId] = useState(null);

  const remaining = initialClips.filter((c) => !(c.id in placed));
  const score = useMemo(() => {
    let correct = 0;
    for (const [cid, bid] of Object.entries(placed)) {
      const clip = initialClips.find((c) => c.id === cid);
      if (clip && clip.correctBin === bid) correct++;
    }
    return { correct, total: Object.keys(placed).length };
  }, [placed]);

  function handleDrop(binId, clipId) {
    const id = clipId || dragId;
    if (!id) return;
    const clip = initialClips.find((c) => c.id === id);
    if (!clip) return;
    setPlaced((p) => ({ ...p, [id]: binId }));
    setFeedback({
      ok: clip.correctBin === binId,
      msg: clip.correctBin === binId
        ? `✓ "${clip.name}" belongs in ${bins.find((b) => b.id === binId).name}`
        : `✗ "${clip.name}" should be in ${bins.find((b) => b.id === clip.correctBin).name}`,
    });
    setDragId(null);
  }

  function reset() {
    setPlaced({});
    setFeedback(null);
  }

  const done = remaining.length === 0;

  return (
    <>
      <header className="page-header">
        <h1>🧠 Workflow Simulator</h1>
        <p>Drag each clip into the correct bin. Learn folder discipline by doing.</p>
      </header>

      <div className="sim-stats">
        <div className="stat">
          <div className="stat-num">{score.correct}/{score.total}</div>
          <div className="stat-label">Correct</div>
        </div>
        <div className="stat">
          <div className="stat-num">{remaining.length}</div>
          <div className="stat-label">Remaining</div>
        </div>
        <button className="btn" onClick={reset}>Reset</button>
        {feedback && (
          <div className={`quiz-feedback ${feedback.ok ? 'good' : 'bad'}`} style={{ marginTop: 0, flex: 1, minWidth: 200 }}>
            {feedback.msg}
          </div>
        )}
      </div>

      {done && score.correct === initialClips.length && (
        <div className="quiz-feedback good" style={{ marginTop: 0 }}>
          🎉 Perfect run! Every clip in the right bin.
        </div>
      )}

      <div className="sim-layout">
        <section className="sim-clips">
          <h3 style={{ marginTop: 0 }}>Unsorted media ({remaining.length})</h3>
          {remaining.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>All clips sorted. Hit Reset to try again.</p>
          ) : (
            <div className="sim-clip-list">
              {remaining.map((c) => (
                <div
                  key={c.id}
                  className="sim-clip"
                  draggable
                  onDragStart={(e) => { setDragId(c.id); e.dataTransfer.setData('text/plain', c.id); }}
                  onClick={() => {
                    // Mobile/keyboard fallback: tap then tap a bin
                    setDragId((curr) => curr === c.id ? null : c.id);
                  }}
                  data-active={dragId === c.id}
                >
                  <span className="sim-clip-icon">📄</span>
                  <span>{c.name}</span>
                </div>
              ))}
            </div>
          )}
          {dragId && (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              Tap a bin below to drop this clip.
            </p>
          )}
        </section>

        <section className="sim-bins">
          {bins.map((b) => {
            const placedHere = Object.entries(placed)
              .filter(([, bid]) => bid === b.id)
              .map(([cid]) => initialClips.find((c) => c.id === cid));
            return (
              <div
                key={b.id}
                className="sim-bin"
                style={{ borderColor: b.color }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); handleDrop(b.id, e.dataTransfer.getData('text/plain')); }}
                onClick={() => dragId && handleDrop(b.id)}
              >
                <div className="sim-bin-head" style={{ background: `color-mix(in srgb, ${b.color} 14%, transparent)`, color: b.color }}>
                  <span style={{ fontSize: '1.3rem' }}>{b.icon}</span>
                  <strong>{b.name}</strong>
                </div>
                <div className="sim-bin-body">
                  {placedHere.length === 0 ? (
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Drop here</span>
                  ) : placedHere.map((c) => (
                    <div
                      key={c.id}
                      className={`sim-placed ${c.correctBin === b.id ? 'good' : 'bad'}`}
                      title={c.correctBin === b.id ? 'Correct' : `Should be in ${bins.find((bb) => bb.id === c.correctBin).name}`}
                    >
                      {c.correctBin === b.id ? '✓' : '✗'} {c.name}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      </div>

      <div className="tip">
        <strong>Why this matters:</strong> Resolve doesn't care where files live, but <em>you will</em> on day 30
        when you're hunting for that one clip. A consistent bin layout = future-you not crying.
      </div>
    </>
  );
}
