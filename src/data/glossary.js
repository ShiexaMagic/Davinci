// Plain-English definitions for terms students get stuck on.
// Edit freely. Each entry: term, short definition, optional "see also" tags.

export const glossary = [
  // --- Editing basics ---
  { term: 'Bin',           category: 'Edit', def: 'A folder inside Resolve\'s Media Pool used to organize clips, timelines and assets.' },
  { term: 'Clip',          category: 'Edit', def: 'Any single piece of media (video, audio, still) sitting in the Media Pool or on the timeline.' },
  { term: 'Timeline',      category: 'Edit', def: 'The ordered sequence of clips, audio and effects that make up your edit.' },
  { term: 'Playhead',      category: 'Edit', def: 'The vertical line showing the current frame on the timeline.' },
  { term: 'In / Out points', category: 'Edit', def: 'Marked boundaries (I and O) defining the part of a clip or timeline you want to use.' },
  { term: 'Ripple edit',   category: 'Edit', def: 'A trim or delete that automatically closes the gap by shifting later clips left.' },
  { term: 'Roll edit',     category: 'Edit', def: 'A trim that moves the cut point between two clips without changing the timeline length.' },
  { term: 'Slip edit',     category: 'Edit', def: 'Changes which part of the source clip is used without moving its position on the timeline.' },
  { term: 'Slide edit',    category: 'Edit', def: 'Moves a clip left or right while the surrounding clips adjust to fill the gap.' },
  { term: 'J-cut / L-cut', category: 'Edit', def: 'Audio leads picture (J) or audio trails picture (L). The classic interview/dialogue trick.' },
  { term: 'Compound clip', category: 'Edit', def: 'A group of clips packaged into a single clip — like a "pre-comp" you can nest and reuse.' },
  { term: 'Snapping',      category: 'Edit', def: 'Magnetic alignment of the playhead and clips to edit points. Toggle with N.' },
  { term: 'Linked selection', category: 'Edit', def: 'When ON, clicking a video clip also selects its synced audio. Toggle with Shift+Cmd+L.' },
  { term: 'Source / Timeline viewer', category: 'Edit', def: 'Two preview windows. Source = raw clip from the Media Pool, Timeline = your edit.' },
  { term: 'Media Pool',    category: 'Edit', def: 'The library panel holding every clip, bin and timeline in your project.' },
  { term: 'Inspector',     category: 'Edit', def: 'The right-side panel where you tweak transform, composite, audio levels, effects per clip.' },
  { term: 'Marker',        category: 'Edit', def: 'A colored flag pinned to a frame for notes, chapters or to-dos. Add with M.' },

  // --- Performance ---
  { term: 'Optimized media', category: 'Performance', def: 'Resolve-generated lower-resolution versions of your footage for smoother editing. Safe to delete.' },
  { term: 'Proxy media',   category: 'Performance', def: 'Same idea as optimized media but stored as separate files you can move between machines.' },
  { term: 'Render cache',  category: 'Performance', def: 'Temporary background renders of effects/grades so playback stays real-time.' },
  { term: 'Smart cache',   category: 'Performance', def: 'Resolve auto-decides which clips and effects to cache. Found in Playback menu.' },

  // --- Color ---
  { term: 'Node',          category: 'Color', def: 'A single grading step in the Color page node graph. Stack them like Photoshop layers.' },
  { term: 'Serial node',   category: 'Color', def: 'A node added in series — its output feeds the next node. The default. Add with Alt+S.' },
  { term: 'Parallel node', category: 'Color', def: 'Two grades mixed together equally instead of stacked. Add with Alt+P.' },
  { term: 'Layer node',    category: 'Color', def: 'Like parallel but the top node sits "above" the lower ones (blend modes). Add with Alt+L.' },
  { term: 'Qualifier',     category: 'Color', def: 'Selects pixels by hue / saturation / luminance — the secondary color tool. Toggle preview with Shift+H.' },
  { term: 'Power Window',  category: 'Color', def: 'A shape mask (circle, rectangle, polygon) that limits a grade to part of the image.' },
  { term: 'Tracker',       category: 'Color', def: 'Locks a Power Window to a moving subject by analyzing motion frame-by-frame.' },
  { term: 'PowerGrade',    category: 'Color', def: 'A saved node tree you can reuse across projects. Lives in the Gallery.' },
  { term: 'LUT',           category: 'Color', def: 'Look-Up Table — a file that remaps colors. Used for log-to-Rec709 conversion or creative looks.' },
  { term: 'Log footage',   category: 'Color', def: 'Flat, low-contrast footage that preserves dynamic range for grading. Looks "washed out" until graded.' },
  { term: 'Rec.709',       category: 'Color', def: 'The standard color space for HD broadcast and most online video.' },
  { term: 'ACES',          category: 'Color', def: 'A pro color-managed workflow that keeps colors consistent across cameras and outputs.' },
  { term: 'Scopes',        category: 'Color', def: 'Visual measuring tools — Waveform, Vectorscope, Parade, Histogram — for objective grading.' },
  { term: 'Color wheels',  category: 'Color', def: 'Lift / Gamma / Gain controls for shadows, midtones and highlights.' },

  // --- Audio (Fairlight) ---
  { term: 'Bus',           category: 'Audio', def: 'A virtual mixing channel that combines multiple tracks (e.g. all dialogue → DIA bus).' },
  { term: 'Submix',        category: 'Audio', def: 'A bus that groups related tracks before sending them to the master output.' },
  { term: 'Loudness (LUFS)', category: 'Audio', def: 'A perceived-loudness measurement. YouTube targets around -14 LUFS, broadcast -23 LUFS.' },
  { term: 'Compressor',    category: 'Audio', def: 'Reduces the difference between loud and quiet — makes dialogue more consistent.' },
  { term: 'EQ',            category: 'Audio', def: 'Equalizer — boost or cut specific frequencies to clean up or shape sound.' },
  { term: 'Sample rate',   category: 'Audio', def: 'Audio resolution in Hz. Standard is 48 kHz for video.' },

  // --- Fusion / VFX ---
  { term: 'Composite',     category: 'Fusion', def: 'Combining multiple images/layers into one frame.' },
  { term: 'Merge node',    category: 'Fusion', def: 'The Fusion node that stacks foreground over background. The most-used node.' },
  { term: 'Mask',          category: 'Fusion', def: 'A shape or matte that limits where an effect or clip is visible.' },
  { term: 'Keyframe',      category: 'Fusion', def: 'A recorded value at a specific time — Resolve animates between keyframes automatically.' },

  // --- Delivery ---
  { term: 'Codec',         category: 'Delivery', def: 'How video is compressed. H.264 for sharing, ProRes/DNxHR for editing/archiving.' },
  { term: 'Container',     category: 'Delivery', def: 'The file wrapper (.mp4, .mov, .mxf) that holds video + audio streams.' },
  { term: 'Bitrate',       category: 'Delivery', def: 'Data per second of video. Higher = better quality + bigger file.' },
  { term: 'Frame rate',    category: 'Delivery', def: 'Frames per second. 24 = cinematic, 30 = TV/web, 60 = sports/slow-mo.' },
  { term: 'Render queue',  category: 'Delivery', def: 'The Deliver page list of jobs waiting to export. Add with Cmd+P, start with Cmd+Shift+P.' },
];

export const glossaryCategories = ['Edit', 'Performance', 'Color', 'Audio', 'Fusion', 'Delivery'];
