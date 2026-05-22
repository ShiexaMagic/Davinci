// "First 10 minutes in a new project" checklist.
// Each step has an id (used as the localStorage key suffix), title, and details.

export const checklistGroups = [
  {
    title: 'Project setup',
    steps: [
      { id: 'fps',       title: 'Set timeline frame rate', detail: 'File → Project Settings → Master Settings. Match your camera (24/25/30/50/60). You CANNOT change this once clips are added.' },
      { id: 'res',       title: 'Set timeline resolution',  detail: 'Same panel. 1920×1080 for HD, 3840×2160 for 4K UHD, 4096×2160 for cinema 4K.' },
      { id: 'audio',     title: 'Set audio sample rate',    detail: 'Project Settings → Audio. Use 48 kHz — the video standard.' },
      { id: 'colormgmt', title: 'Pick a color science',     detail: 'Project Settings → Color Management. "DaVinci YRGB" is fine to start. Use "DaVinci YRGB Color Managed" if mixing cameras or grading log footage.' },
      { id: 'autosave',  title: 'Enable Live Save & backups', detail: 'Resolve → Preferences → User → Project Save and Load. Turn on Live Save and Project Backups (every 10 min, 3 versions).' },
    ],
  },
  {
    title: 'Folders & bins',
    steps: [
      { id: 'rootfolder', title: 'Create the project root folder',  detail: 'On disk: MyProject/ with the 10 numbered subfolders (see Folder Structure page).' },
      { id: 'bins',       title: 'Recreate the bins inside Resolve', detail: 'Right-click in Media Pool → New Bin: 01_Timelines, 02_Footage, 03_Audio, 04_Graphics, 05_Stills.' },
    ],
  },
  {
    title: 'Import & prep media',
    steps: [
      { id: 'copyfootage', title: 'Copy camera cards to 02_Footage', detail: 'Use the camera vendor\'s offload tool or Hedge / Shotput. Verify checksums. NEVER work off the card.' },
      { id: 'import',      title: 'Drag footage into the right bins', detail: 'Drag from Finder/Explorer straight into 02_Footage bin. Resolve will not move or copy the files.' },
      { id: 'sync',        title: 'Sync external audio (if any)',     detail: 'Select video + audio clips → right-click → Auto Sync Audio → Based On Waveform.' },
      { id: 'proxies',     title: 'Generate optimized media',         detail: 'Select clips → right-click → Generate Optimized Media. Toggle Playback → Use Optimized Media if Available.' },
    ],
  },
  {
    title: 'Save & version',
    steps: [
      { id: 'save',         title: 'Save the project',                 detail: 'Cmd / Ctrl + S. Get into the habit every few minutes.' },
      { id: 'export-drp',   title: 'Export a .drp into 01_Project_Files', detail: 'Project Manager → right-click project → Export. Name it with date + version.' },
      { id: 'name-timeline',title: 'Name the first timeline clearly',  detail: 'e.g. ProjectName_v01_RoughCut. New version = duplicate the timeline first, then edit.' },
    ],
  },
  {
    title: 'Before you start cutting',
    steps: [
      { id: 'workspace',   title: 'Choose your starting page',         detail: 'Cut page (Shift+2) for fast assembly, Edit page (Shift+3) for full control.' },
      { id: 'shortcuts',   title: 'Pick the shortcut preset you know', detail: 'DaVinci Resolve menu → Keyboard Customization → top-right dropdown. Premiere or Final Cut presets are available.' },
      { id: 'autosave-test', title: 'Confirm autosave is working',     detail: 'Make a small edit, wait 30 seconds, check the title bar — no asterisk = saved.' },
    ],
  },
];

// Flat list helper for progress percentage.
export const allChecklistIds = checklistGroups.flatMap((g) => g.steps.map((s) => s.id));
