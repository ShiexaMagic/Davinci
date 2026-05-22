// DaVinci Resolve shortcuts — sourced from:
// https://motionarray.com/learn/davinci-resolve/davinci-resolve-keyboard-shortcuts/
//
// "combo" uses tokens from KeyboardKey.jsx:
//   Cmd  → ⌘ on Mac, "Ctrl" on Windows  (matches Command/Control in the source)
//   Alt  → ⌥ on Mac, "Alt"  on Windows  (matches Option/Alt in the source)
//   Ctrl → ⌃ on Mac, "Ctrl" on Windows  (literal Control key)
//   Shift, Enter, Esc, Space, Tab, Backspace, Delete, Up/Down/Left/Right
// Anything else (letters, numbers, /, [, ], \, ;, ´, ., ,) is shown literally.

export const shortcutGroups = [
  {
    id: 'page-nav',
    title: 'Page Navigation',
    shortcuts: [
      { combo: 'Shift+1', action: 'Go to Media page' },
      { combo: 'Shift+2', action: 'Go to Cut page' },
      { combo: 'Shift+3', action: 'Go to Edit page' },
      { combo: 'Shift+4', action: 'Go to Fusion page' },
      { combo: 'Shift+5', action: 'Go to Color page' },
      { combo: 'Shift+6', action: 'Go to Fairlight page' },
      { combo: 'Shift+7', action: 'Go to Deliver page' },
    ],
  },
  {
    id: 'file',
    title: 'File',
    shortcuts: [
      { combo: 'Shift+Cmd+N', action: 'New Bin' },
      { combo: 'Cmd+N', action: 'New Timeline' },
      { combo: 'Cmd+S', action: 'Save Project' },
      { combo: 'Shift+Cmd+S', action: 'Save Project As…' },
      { combo: 'Cmd+I', action: 'Import Project' },
      { combo: 'Cmd+E', action: 'Export Project' },
    ],
  },
  {
    id: 'timeline-nav',
    title: 'Timeline Navigation',
    shortcuts: [
      { combo: ';', action: 'Go to First Frame' },
      { combo: '´', action: 'Go to Last Frame' },
      { combo: '/', action: 'Play Around Current Frame' },
      { combo: 'Home', action: 'Go to Timeline Start (Mac: Fn + Left)' },
      { combo: 'End', action: 'Go to Timeline End (Mac: Fn + Right)' },
      { combo: 'Up', action: 'Previous Clip / Edit' },
      { combo: 'Down', action: 'Next Clip / Edit' },
      { combo: 'Left', action: 'Step One Frame Reverse' },
      { combo: 'Right', action: 'Step One Frame Forward' },
    ],
  },
  {
    id: 'marking',
    title: 'Marking',
    shortcuts: [
      { combo: 'I', action: 'Mark In' },
      { combo: 'O', action: 'Mark Out' },
      { combo: 'Alt+I', action: 'Clear In' },
      { combo: 'Alt+O', action: 'Clear Out' },
      { combo: 'X', action: 'Mark Clip' },
      { combo: 'M', action: 'Add Marker' },
      { combo: 'Cmd+M', action: 'Add & Modify Marker' },
      { combo: 'Shift+M', action: 'Modify Marker' },
      { combo: 'Alt+M', action: 'Delete Marker' },
    ],
  },
  {
    id: 'playback',
    title: 'Playback',
    shortcuts: [
      { combo: 'Space', action: 'Pause / Start Playback' },
      { combo: 'J', action: 'Play Reverse' },
      { combo: 'K', action: 'Stop' },
      { combo: 'L', action: 'Play Forward' },
      { combo: 'Shift+L', action: 'Fast Forward' },
      { combo: 'Shift+J', action: 'Fast Reverse' },
      { combo: 'Cmd+/', action: 'Loop / Unloop' },
      { combo: 'Alt+/', action: 'Play In to Out' },
      { combo: 'Alt+Cmd+/', action: 'Play to Out' },
    ],
  },
  {
    id: 'editing',
    title: 'Editing',
    shortcuts: [
      { combo: 'A', action: 'Normal Edit Mode' },
      { combo: 'T', action: 'Trim / Trim Mode' },
      { combo: 'B', action: 'Blade' },
      { combo: 'Cmd+B', action: 'Razor' },
      { combo: 'F9', action: 'Insert Edit' },
      { combo: 'F10', action: 'Overwrite Edit' },
      { combo: 'F11', action: 'Replace Edit' },
      { combo: 'F12', action: 'Place On Top Edit' },
      { combo: 'Backspace', action: 'Delete Selected' },
      { combo: 'Shift+F11', action: 'Fit To Fill' },
      { combo: 'Shift+F12', action: 'Append At End' },
      { combo: 'W', action: 'Dynamic Trim Mode' },
      { combo: 'Y', action: 'Select Clips Forward On This Track' },
      { combo: 'Cmd+Y', action: 'Select Clips Backward On This Track' },
      { combo: 'U', action: 'Edit Point Type' },
      { combo: 'V', action: 'Select Nearest Edit Point' },
      { combo: 'N', action: 'Snapping On / Off' },
      { combo: ',', action: 'Nudge One Frame Left' },
      { combo: '.', action: 'Nudge One Frame Right' },
      { combo: 'Shift+V', action: 'Select Nearest Clip / Gap' },
      { combo: 'Shift+Cmd+L', action: 'Linked Selection' },
      { combo: 'Alt+Cmd+L', action: 'Clip Link' },
      { combo: 'D', action: 'Enable / Disable Clip' },
      { combo: 'Cmd+\\', action: 'Split Clip' },
      { combo: 'Alt+\\', action: 'Join Clips' },
    ],
  },
  {
    id: 'effects',
    title: 'Effects',
    shortcuts: [
      { combo: 'Cmd+T', action: 'Add Transition' },
      { combo: 'Cmd+R', action: 'Retime Controls' },
      { combo: 'Alt+Cmd+R', action: 'Reset Retime' },
      { combo: 'Alt+V', action: 'Paste Attribute' },
      { combo: 'Cmd+[', action: 'Add Keyframe' },
      { combo: 'Cmd+]', action: 'Add Static Keyframe' },
      { combo: 'Alt+]', action: 'Delete Keyframe' },
      { combo: '[', action: 'Go to Previous Keyframe' },
      { combo: ']', action: 'Go to Next Keyframe' },
    ],
  },
  {
    id: 'general',
    title: 'General',
    shortcuts: [
      { combo: 'Cmd+Z', action: 'Undo' },
      { combo: 'Shift+Cmd+Z', action: 'Redo' },
      { combo: 'Cmd+C', action: 'Copy' },
      { combo: 'Cmd+V', action: 'Paste' },
      { combo: 'Cmd+A', action: 'Select All' },
      { combo: 'Shift+Cmd+A', action: 'Deselect All' },
      { combo: 'Shift+Delete', action: 'Delete with Ripple' },
      { combo: 'Alt+Cmd+K', action: 'Open Keyboard Customization' },
    ],
  },
];

// Flat list helper for global search.
export const allShortcuts = shortcutGroups.flatMap((g) =>
  g.shortcuts.map((s) => ({ ...s, group: g.title, groupId: g.id }))
);
