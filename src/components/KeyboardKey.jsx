import { useOS } from '../context/OSContext.jsx';

// Mapping from generic key tokens to display strings per OS.
// Use tokens like 'Cmd', 'Ctrl', 'Alt', 'Shift', 'Enter', 'Esc', 'Space', 'Tab', 'Backspace',
// 'Up', 'Down', 'Left', 'Right', or any literal letter/number ('A', '1', '/', etc.).
const KEY_MAP = {
  Cmd:    { mac: '⌘',     win: 'Ctrl' },     // Common cross-platform "command" mapping.
  CmdMac: { mac: '⌘',     win: '⌘' },         // Force Cmd on both (rare).
  Ctrl:   { mac: '⌃',     win: 'Ctrl' },     // Literal Control key.
  Alt:    { mac: '⌥',     win: 'Alt' },
  Shift:  { mac: '⇧',     win: 'Shift' },
  Enter:  { mac: '⏎',     win: 'Enter' },
  Return: { mac: '⏎',     win: 'Enter' },
  Esc:    { mac: 'Esc',   win: 'Esc' },
  Space:  { mac: 'Space', win: 'Space' },
  Tab:    { mac: '⇥',     win: 'Tab' },
  Backspace: { mac: '⌫',  win: 'Backspace' },
  Delete: { mac: '⌦',     win: 'Delete' },
  Up:     { mac: '↑',     win: '↑' },
  Down:   { mac: '↓',     win: '↓' },
  Left:   { mac: '←',     win: '←' },
  Right:  { mac: '→',     win: '→' },
};

function displayKey(token, os) {
  const m = KEY_MAP[token];
  if (m) return m[os];
  return token;
}

export default function KeyboardKey({ combo }) {
  const { os } = useOS();
  // combo is like "Cmd+Shift+S" — split on '+' but keep '+' as a literal if double-plussed.
  const parts = combo.split('+').map((p) => p.trim()).filter(Boolean);

  return (
    <span className="keys-row">
      {parts.map((p, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
          <kbd className="kbd">{displayKey(p, os)}</kbd>
          {i < parts.length - 1 && <span className="kbd-plus">+</span>}
        </span>
      ))}
    </span>
  );
}
