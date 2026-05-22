// Visual keyboard map — keys grouped by category, hover/click to see action.
// Each row matches a US ANSI keyboard layout.

export const keyboardRows = [
  // Row 1: Esc + function keys
  [
    { k: 'Esc', w: 1.25 },
    { spacer: 0.5 },
    { k: 'F1' }, { k: 'F2' }, { k: 'F3' }, { k: 'F4' },
    { spacer: 0.25 },
    { k: 'F5' }, { k: 'F6' }, { k: 'F7' }, { k: 'F8' },
    { spacer: 0.25 },
    { k: 'F9' }, { k: 'F10' }, { k: 'F11' }, { k: 'F12' },
  ],
  // Row 2: number row
  [
    { k: '`' }, { k: '1' }, { k: '2' }, { k: '3' }, { k: '4' }, { k: '5' },
    { k: '6' }, { k: '7' }, { k: '8' }, { k: '9' }, { k: '0' }, { k: '-' }, { k: '=' },
    { k: '⌫', w: 2, label: 'Backspace' },
  ],
  // Row 3: QWERTY
  [
    { k: 'Tab', w: 1.5 },
    { k: 'Q' }, { k: 'W' }, { k: 'E' }, { k: 'R' }, { k: 'T' },
    { k: 'Y' }, { k: 'U' }, { k: 'I' }, { k: 'O' }, { k: 'P' },
    { k: '[' }, { k: ']' }, { k: '\\', w: 1.5 },
  ],
  // Row 4: ASDF
  [
    { k: 'Caps', w: 1.75 },
    { k: 'A' }, { k: 'S' }, { k: 'D' }, { k: 'F' }, { k: 'G' },
    { k: 'H' }, { k: 'J' }, { k: 'K' }, { k: 'L' }, { k: ';' }, { k: "'" },
    { k: '⏎', w: 2.25, label: 'Enter' },
  ],
  // Row 5: ZXCV
  [
    { k: '⇧', w: 2.25, label: 'Shift' },
    { k: 'Z' }, { k: 'X' }, { k: 'C' }, { k: 'V' }, { k: 'B' },
    { k: 'N' }, { k: 'M' }, { k: ',' }, { k: '.' }, { k: '/' },
    { k: '⇧', w: 2.75, label: 'Shift' },
  ],
  // Row 6: bottom modifiers
  [
    { k: 'Ctrl', w: 1.25 },
    { k: 'Alt', w: 1.25 },
    { k: 'Cmd', w: 1.25 },
    { k: 'Space', w: 6.25 },
    { k: 'Cmd', w: 1.25 },
    { k: 'Alt', w: 1.25 },
    { k: 'Ctrl', w: 1.25 },
  ],
];

// Map a key (uppercase, no modifier) to its DaVinci function and category.
// category drives color. Use simple keys; modifier-based shortcuts (Cmd+S) are NOT shown
// on the map directly — instead the modifier keys glow when a category is active.
export const keyFunctions = {
  // Edit / Trim tools (E group)
  'A': { cat: 'edit',  desc: 'Selection tool' },
  'T': { cat: 'edit',  desc: 'Trim Edit Mode' },
  'B': { cat: 'edit',  desc: 'Blade tool' },
  'P': { cat: 'edit',  desc: 'Insert clip / Edit point' },

  // Playback (J/K/L is iconic)
  'J': { cat: 'play',  desc: 'Play backward (tap again = faster)' },
  'K': { cat: 'play',  desc: 'Stop playback' },
  'L': { cat: 'play',  desc: 'Play forward (tap again = faster)' },
  'Space': { cat: 'play', desc: 'Play / pause' },

  // Marking
  'I': { cat: 'mark',  desc: 'Set In point' },
  'O': { cat: 'mark',  desc: 'Set Out point' },
  'M': { cat: 'mark',  desc: 'Add marker' },
  'X': { cat: 'mark',  desc: 'Mark clip (set In and Out around clip)' },

  // Edit operations
  'F9':  { cat: 'op', desc: 'Insert clip' },
  'F10': { cat: 'op', desc: 'Overwrite clip' },
  'F11': { cat: 'op', desc: 'Replace clip' },
  'F12': { cat: 'op', desc: 'Place on top' },
  'N':   { cat: 'op', desc: 'Toggle snapping' },

  // Navigation
  'Up':    { cat: 'nav', desc: 'Previous edit' },
  'Down':  { cat: 'nav', desc: 'Next edit' },
  'Left':  { cat: 'nav', desc: 'One frame back' },
  'Right': { cat: 'nav', desc: 'One frame forward' },
  ',':     { cat: 'nav', desc: 'Nudge clip 1 frame left' },
  '.':     { cat: 'nav', desc: 'Nudge clip 1 frame right' },

  // View / zoom
  '+': { cat: 'view', desc: 'Zoom in timeline' },
  '-': { cat: 'view', desc: 'Zoom out timeline' },
  '=': { cat: 'view', desc: 'Zoom in timeline' },
  '/': { cat: 'view', desc: 'Play around current frame' },
};

export const categoryMeta = {
  edit: { label: 'Edit / Trim', color: '#0071e3' },
  play: { label: 'Playback',    color: '#34c759' },
  mark: { label: 'Marking',     color: '#ff9500' },
  op:   { label: 'Edit ops',    color: '#af52de' },
  nav:  { label: 'Navigation',  color: '#5ac8fa' },
  view: { label: 'View / Zoom', color: '#ff2d55' },
};
