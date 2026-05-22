import { useEffect, useMemo, useState } from 'react';
import KeyboardKey from '../components/KeyboardKey.jsx';
import { allShortcuts } from '../data/shortcuts.js';

const STORAGE_KEY = 'quiz-stats';

function loadStats() {
  if (typeof window === 'undefined') return { correct: 0, wrong: 0, missed: {} };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { correct: 0, wrong: 0, missed: {} };
  } catch {
    return { correct: 0, wrong: 0, missed: {} };
  }
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Pick a random shortcut weighted by how often the student got it wrong.
function pickWeighted(missed) {
  const weighted = allShortcuts.map((s) => ({
    ...s,
    weight: 1 + (missed[s.combo] || 0) * 2, // missed shortcuts appear more often
  }));
  const total = weighted.reduce((sum, s) => sum + s.weight, 0);
  let r = Math.random() * total;
  for (const s of weighted) {
    if ((r -= s.weight) <= 0) return s;
  }
  return weighted[0];
}

function buildQuestion(missed) {
  const correct = pickWeighted(missed);
  // 3 distractors from a different group when possible.
  const pool = allShortcuts.filter(
    (s) => s.combo !== correct.combo && s.action !== correct.action
  );
  const distractors = shuffle(pool).slice(0, 3);
  const options = shuffle([correct, ...distractors]);
  return { correct, options };
}

export default function Quiz() {
  const [stats, setStats] = useState(loadStats);
  const [question, setQuestion] = useState(() => buildQuestion(loadStats().missed));
  const [picked, setPicked] = useState(null); // the action string that was clicked
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(stats)); } catch { /* ignore */ }
  }, [stats]);

  const total = stats.correct + stats.wrong;
  const accuracy = total === 0 ? 0 : Math.round((stats.correct / total) * 100);

  const topMissed = useMemo(() => {
    return Object.entries(stats.missed)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([combo, count]) => {
        const item = allShortcuts.find((s) => s.combo === combo);
        return item ? { ...item, count } : null;
      })
      .filter(Boolean);
  }, [stats.missed]);

  const answer = (option) => {
    if (picked) return; // already answered
    setPicked(option.action);
    if (option.action === question.correct.action) {
      setStats((p) => ({ ...p, correct: p.correct + 1 }));
      setStreak((s) => {
        const next = s + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });
    } else {
      setStats((p) => ({
        ...p,
        wrong: p.wrong + 1,
        missed: { ...p.missed, [question.correct.combo]: (p.missed[question.correct.combo] || 0) + 1 },
      }));
      setStreak(0);
    }
  };

  const next = () => {
    setPicked(null);
    setQuestion(buildQuestion(stats.missed));
  };

  const reset = () => {
    setStats({ correct: 0, wrong: 0, missed: {} });
    setStreak(0);
    setBestStreak(0);
    setPicked(null);
    setQuestion(buildQuestion({}));
  };

  const isCorrect = picked === question.correct.action;

  return (
    <>
      <header className="page-header">
        <h1>🎯 Shortcut Quiz</h1>
        <p>Pick the action that matches the shortcut. Missed ones come back more often.</p>
      </header>

      {/* STATS */}
      <div className="quiz-stats no-print">
        <div className="stat">
          <div className="stat-num">{stats.correct}</div>
          <div className="stat-label">Correct</div>
        </div>
        <div className="stat">
          <div className="stat-num">{stats.wrong}</div>
          <div className="stat-label">Wrong</div>
        </div>
        <div className="stat">
          <div className="stat-num">{accuracy}%</div>
          <div className="stat-label">Accuracy</div>
        </div>
        <div className="stat">
          <div className="stat-num">🔥 {streak}</div>
          <div className="stat-label">Streak (best {bestStreak})</div>
        </div>
        <button className="btn" onClick={reset} style={{ marginLeft: 'auto' }}>Reset stats</button>
      </div>

      {/* QUESTION */}
      <section className="quiz-card">
        <div className="quiz-prompt">What does this shortcut do?</div>
        <div className="quiz-keys">
          <KeyboardKey combo={question.correct.combo} />
        </div>
        <div className="quiz-group-tag">{question.correct.group}</div>

        <div className="quiz-options">
          {question.options.map((opt) => {
            let className = 'quiz-option';
            if (picked) {
              if (opt.action === question.correct.action) className += ' correct';
              else if (opt.action === picked) className += ' wrong';
              else className += ' dimmed';
            }
            return (
              <button
                key={opt.action}
                className={className}
                onClick={() => answer(opt)}
                disabled={!!picked}
              >
                {opt.action}
              </button>
            );
          })}
        </div>

        {picked && (
          <div className={`quiz-feedback ${isCorrect ? 'good' : 'bad'}`}>
            {isCorrect ? (
              <>✓ Correct! Nice one.</>
            ) : (
              <>✗ Not quite — the answer was <strong>{question.correct.action}</strong>.</>
            )}
            <button className="btn primary" onClick={next} style={{ marginLeft: '1rem' }}>
              Next →
            </button>
          </div>
        )}
      </section>

      {/* MOST MISSED */}
      {topMissed.length > 0 && (
        <section style={{ marginTop: '2rem' }}>
          <h2>📌 Your most-missed shortcuts</h2>
          <div className="missed-list">
            {topMissed.map((m) => (
              <div key={m.combo} className="missed-item">
                <KeyboardKey combo={m.combo} />
                <span className="missed-action">{m.action}</span>
                <span className="missed-count">missed {m.count}×</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
