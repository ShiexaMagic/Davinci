// Common DaVinci Resolve problems with their root causes and fixes.
// Edit freely. Each entry: id, symptom, category, causes[], fixes[], tip (optional).

export const troubles = [
  {
    id: 'red-frames',
    category: 'Playback',
    symptom: 'Red frames or red bar above the timeline',
    causes: [
      'Media is offline — Resolve can\'t find the original file.',
      'The clip\'s codec is not supported on your machine.',
    ],
    fixes: [
      'Right-click the clip → Relink Selected Clips and point to the file.',
      'Generate Optimized Media for the clip (right-click in Media Pool).',
      'Check the file path hasn\'t moved. If it has, restore it or relink.',
    ],
    tip: 'Red = missing media. Black with no thumbnail = generating cache.',
  },
  {
    id: 'choppy-playback',
    category: 'Playback',
    symptom: 'Stuttery, laggy or low-FPS playback',
    causes: [
      'Working with heavy codecs (H.265, raw) without proxies.',
      'Render cache is off.',
      'Timeline resolution too high for your GPU.',
    ],
    fixes: [
      'Generate Optimized Media and enable Playback → Use Optimized Media.',
      'Set Playback → Render Cache to Smart or User.',
      'Lower Timeline Proxy Mode (Playback menu) to Half or Quarter.',
      'Close other GPU-heavy apps (browser tabs, Photoshop).',
    ],
  },
  {
    id: 'audio-out-of-sync',
    category: 'Audio',
    symptom: 'Audio drifts out of sync with video',
    causes: [
      'Project frame rate doesn\'t match the camera frame rate.',
      'Variable-frame-rate footage (typical from phones / screen recordings).',
      'Audio sample rate mismatch.',
    ],
    fixes: [
      'Check File → Project Settings → Master matches the camera\'s frame rate.',
      'Transcode VFR clips to constant frame rate (use HandBrake or Shutter Encoder) before importing.',
      'Set Audio sample rate to 48 kHz in Project Settings.',
    ],
    tip: 'If sync drifts gradually, it\'s a frame-rate mismatch. If it\'s a fixed offset, slip the audio clip.',
  },
  {
    id: 'no-audio-output',
    category: 'Audio',
    symptom: 'No sound during playback',
    causes: [
      'Wrong audio output device selected.',
      'Track muted or fader pulled down.',
      'Audio is on a track Resolve isn\'t monitoring.',
    ],
    fixes: [
      'Resolve → Preferences → System → Audio I/O → set Output to your speakers/headphones.',
      'Check the M (mute) and S (solo) buttons on each timeline track.',
      'Open Mixer (View → Mixer) and confirm the master fader is up.',
    ],
  },
  {
    id: 'render-stuck',
    category: 'Delivery',
    symptom: 'Render stuck at 99% or fails near the end',
    causes: [
      'A single problem frame (corrupt clip, missing media).',
      'Output drive ran out of space.',
      'GPU driver crash or Resolve hit memory limit.',
    ],
    fixes: [
      'Cancel the render. In Deliver, set the render range to In/Out and binary-search to find the bad frame.',
      'Check destination drive free space. Aim for 2× the expected output size.',
      'Render in segments (e.g. by markers). Combine in a final pass.',
      'Update GPU drivers and restart Resolve.',
    ],
  },
  {
    id: 'missing-media-on-open',
    category: 'Project',
    symptom: 'Media is offline when reopening the project',
    causes: [
      'External drive isn\'t mounted.',
      'Files were renamed or moved on disk.',
      'Project was opened on a different OS with different paths.',
    ],
    fixes: [
      'Mount the drive BEFORE opening the project.',
      'Right-click in Media Pool → Relink Clips → point to the new location. Resolve relinks the whole folder.',
      'Use consistent folder structures across machines (see Folder Structure page).',
    ],
  },
  {
    id: 'project-cant-open',
    category: 'Project',
    symptom: 'Project won\'t open / crashes on launch',
    causes: [
      'Database corruption.',
      'A corrupt clip in the Media Pool.',
      'GPU/driver issue.',
    ],
    fixes: [
      'Project Manager → right-click project → Restore from Backup.',
      'Open with a different database, then import the .drp.',
      'Disable startup auto-load: hold Shift while launching Resolve to skip opening the last project.',
    ],
    tip: 'Always export .drp backups into 01_Project_Files at the end of every session.',
  },
  {
    id: 'export-too-large',
    category: 'Delivery',
    symptom: 'Final file is way too big for the platform',
    causes: [
      'Wrong codec (ProRes/DNxHR are huge — those are masters, not deliverables).',
      'Bitrate set too high.',
    ],
    fixes: [
      'Use H.264 or H.265 with the YouTube/Vimeo preset.',
      'For Instagram/TikTok use H.264, ~10 Mbps for 1080p.',
      'Render a master ProRes once → re-encode that to platform versions.',
    ],
  },
  {
    id: 'gpu-error',
    category: 'System',
    symptom: '"GPU memory full" or "Unsupported GPU processing mode"',
    causes: [
      'Timeline resolution too high for VRAM.',
      'Too many caching/Fusion operations at once.',
    ],
    fixes: [
      'Preferences → Memory and GPU → switch GPU processing mode (CUDA/OpenCL/Metal) to whatever your card supports best.',
      'Lower Timeline Proxy Mode.',
      'Reduce Fusion render quality during edit.',
    ],
  },
  {
    id: 'fcpx-color-shift',
    category: 'Color',
    symptom: 'Exported video looks different (washed out / over-saturated) on YouTube or QuickTime',
    causes: [
      'Color tag mismatch — Quicktime assumes a different gamma than Resolve exported.',
      'Wrong output color space.',
    ],
    fixes: [
      'Deliver page → Advanced Settings → Data Levels: Video. Color Space: Rec.709.',
      'For YouTube, render with H.264, Rec.709 / Gamma 2.4.',
      'Preview in VLC (which respects color tags) instead of QuickTime.',
    ],
  },
  {
    id: 'fusion-slow',
    category: 'Fusion',
    symptom: 'Fusion comp is extremely slow to play',
    causes: [
      'Fusion is single-threaded for many operations.',
      'High-resolution renders, complex node trees.',
    ],
    fixes: [
      'Use Proxy mode in the Fusion viewer (top-right dropdown).',
      'Set the Fusion render range to just the section you\'re working on.',
      'Cache the comp: right-click the clip on the Edit page → Render Cache Fusion Output.',
    ],
  },
];

export const troubleCategories = ['Playback', 'Audio', 'Project', 'Delivery', 'Color', 'Fusion', 'System'];
