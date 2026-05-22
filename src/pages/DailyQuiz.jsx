import { useEffect, useMemo, useState } from 'react';
import { allShortcuts } from '../data/shortcuts.js';
import KeyboardKey from '../components/KeyboardKey.jsx';

const STORAGE_KEY = 'daily-quiz-v1';
const QUESTIONS_PER_DAY = 5;

// Deterministic seed-from-string → number 0..2^32
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function pickN(arr, n, rng) {
  const copy = [...arr];
  const out = [];
  for (let i = 0; i < n && copy.length > 0; i++) {
    const idx = Math.floor(rng() * copy.length);
    out.push(copy.splice(idx, 1)[0]);
  }
  return out;
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;
}

function load() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
}
function save(s) { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); }

export default function DailyQuiz() {
  const [state, setState] = useState(load);
  const today = todayKey();

  // Build today's deterministic 5 questions
  const todays = useMemo(() => {
    const rng = mulberry32(hash(today));
    const picks = pickN(allShortcuts, QUESTIONS_PER_DAY, rng);
    return picks.map((s) => {
      const wrongPool = allShortcuts.filter((x) => x.action !== s.action);
      const wrong = pickN(wrongPool, 3, rng);
      const opts = pickN([s, ...wrong], 4, rng);
      return { combo: s.combo, group: s.group, correct: s.action, options: opts.map((o) => o.action) };
    });
  }, [today]);

  const todayState = state[today] || { idx: 0, correct: 0, answers: [] };
  const finished = todayState.idx >= QUESTIONS_PER_DAY;
  const q = !finished ? todays[todayState.idx] : null;

  const [picked, setPicked] = useState(null);

  useEffect(() => { save(state); }, [state]);

  function answer(option) {
    if (picked) return;
    setPicked(option);
    const isRight = option === q.correct;
    const nextDay = {
      idx: todayState.idx + 1,
      correct: todayState.correct + (isRight ? 1 : 0),
      answers: [...todayState.answers, { combo: q.combo, action: q.correct, picked: option, ok: isRight }],
    };
    setTimeout(() => {
      setState((s) => ({ ...s, [today]: nextDay }));
      setPicked(null);
    }, 900);
  }

  // Streak: consecutive days with at least one completed daily (any score)
  const streak = useMemo(() => {
    let s = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const k = `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;
      const day = state[k];
      if (day && day.idx >= QUESTIONS_PER_DAY) { s++; d.setDate(d.getDate() - 1); }
      else break;
    }
    return s;
  }, [state]);

  const totalDone = Object.values(state).filter((d) => d.idx >= QUESTIONS_PER_DAY).length;

  return (
    <>
      <header className="page-header">
        <h1>🔥 Daily 5</h1>
        <p>Five new shortcut questions every day. Build a streak, build muscle memory.</p>
      </header>

      <div className="quiz-stats">
        <div className="stat"><div className="stat-num">{streak} 🔥</div><div className="stat-label">Day streak</div></div>
        <div className="stat"><div className="stat-num">{totalDone}</div><div className="stat-label">Days done</div></div>
        <div className="stat"><div className="stat-num">{Math.min(todayState.idx, QUESTIONS_PER_DAY)}/{QUESTIONS_PER_DAY}</div><div className="stat-label">Today</div></div>
        <div className="stat"><div className="stat-num">{todayState.correct}</div><div className="stat-label">Correct today</div></div>
      </div>

      {!finished && q && (
        <div className="quiz-card">
          <div className="quiz-prompt">Question {todayState.idx + 1} of {QUESTIONS_PER_DAY}</div>
          <div className="quiz-keys"><KeyboardKey combo={q.combo} /></div>
          <div className="quiz-group-tag">{q.group}</div>
          <div className="quiz-options">
            {q.options.map((opt) => {
              let cls = 'quiz-option';
              if (picked) {
                if (opt === q.correct) cls += ' correct';
                else if (opt === picked) cls += ' wrong';
                else cls += ' dimmed';
              }
              return (
                <button key={opt} className={cls} disabled={!!picked} onClick={() => answer(opt)}>
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {finished && (
        <div className="quiz-card">
          <h2 style={{ marginTop: 0, border: 'none' }}>You're done for today 🎉</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Score: <strong>{todayState.correct}/{QUESTIONS_PER_DAY}</strong>.
            Come back tomorrow for 5 fresh questions.
          </p>
          <h4 style={{ marginTop: '1.5rem' }}>Today's recap</h4>
          <div className="missed-list" style={{ textAlign: 'left' }}>
            {todayState.answers.map((a, i) => (
              <div key={i} className="missed-item">
                <KeyboardKey combo={a.combo} />
                <span className="missed-action">{a.action}</span>
                <span style={{ color: a.ok ? '#34c759' : '#ff3b30', fontWeight: 600 }}>{a.ok ? '✓' : '✗'}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="tip">
        <strong>Why daily?</strong> Five focused reps a day beats one big cram session.
        Spaced repetition is how shortcuts actually become muscle memory.
      </div>
    </>
  );
}
