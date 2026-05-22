// Project folder templates — generated as a downloadable .zip on the client.
// Each template is a tree of folder paths; we add a tiny README in each leaf
// so the folder actually appears in the zip (zips can't carry empty folders well).

export const templates = [
  {
    id: 'short-film',
    name: 'Short Film',
    icon: '🎬',
    desc: 'Multi-day narrative project with scene/take organization, sound design, and graded deliverables.',
    folders: [
      '01_PROJECT',
      '02_FOOTAGE/Day01',
      '02_FOOTAGE/Day02',
      '02_FOOTAGE/Day03',
      '03_AUDIO/Dialog',
      '03_AUDIO/Music',
      '03_AUDIO/SFX',
      '04_VFX/Stock',
      '04_VFX/Renders',
      '05_GRAPHICS/Titles',
      '05_GRAPHICS/Logos',
      '06_PROXIES',
      '07_DELIVERABLES/Master',
      '07_DELIVERABLES/Web',
      '07_DELIVERABLES/Festival',
      '08_REFERENCE',
      '99_BACKUPS',
    ],
  },
  {
    id: 'youtube',
    name: 'YouTube Video',
    icon: '▶️',
    desc: 'Lean weekly-channel structure. Ship fast, archive clean.',
    folders: [
      '01_PROJECT',
      '02_FOOTAGE/A-roll',
      '02_FOOTAGE/B-roll',
      '02_FOOTAGE/Screen',
      '03_AUDIO/Voiceover',
      '03_AUDIO/Music',
      '03_AUDIO/SFX',
      '04_GRAPHICS/Thumbnails',
      '04_GRAPHICS/Lower Thirds',
      '05_DELIVERABLES',
      '99_BACKUPS',
    ],
  },
  {
    id: 'documentary',
    name: 'Documentary',
    icon: '📰',
    desc: 'Interview-heavy, multi-cam friendly, with transcripts and archival.',
    folders: [
      '01_PROJECT',
      '02_FOOTAGE/Interviews',
      '02_FOOTAGE/B-roll',
      '02_FOOTAGE/Archive',
      '03_AUDIO/Lavaliers',
      '03_AUDIO/Boom',
      '03_AUDIO/Music',
      '04_TRANSCRIPTS',
      '05_GRAPHICS',
      '06_PROXIES',
      '07_DELIVERABLES',
      '99_BACKUPS',
    ],
  },
  {
    id: 'music-video',
    name: 'Music Video',
    icon: '🎵',
    desc: 'Multi-take, multi-cam, single song. Audio-locked from day one.',
    folders: [
      '01_PROJECT',
      '02_FOOTAGE/Take01',
      '02_FOOTAGE/Take02',
      '02_FOOTAGE/Take03',
      '03_AUDIO/Master Track',
      '03_AUDIO/Reference',
      '04_VFX',
      '05_DELIVERABLES',
      '99_BACKUPS',
    ],
  },
  {
    id: 'wedding',
    name: 'Wedding / Event',
    icon: '💍',
    desc: 'Multi-cam ceremony + reception, highlight reel deliverables.',
    folders: [
      '01_PROJECT',
      '02_FOOTAGE/Cam-A_Ceremony',
      '02_FOOTAGE/Cam-B_Ceremony',
      '02_FOOTAGE/Reception',
      '02_FOOTAGE/Drone',
      '03_AUDIO/Officiant',
      '03_AUDIO/Music',
      '04_PHOTOS',
      '05_DELIVERABLES/Highlight',
      '05_DELIVERABLES/Full Ceremony',
      '99_BACKUPS',
    ],
  },
];

export const readmeTemplate = (templateName, projectName) => `# ${projectName}

Project folder generated from the **${templateName}** template
by the DaVinci Workshop guide.

## Conventions
- Never rename media after import (Resolve will lose the link).
- Use \`v01\`, \`v02\` … in timeline names.
- 99_BACKUPS holds your dated .drp project exports.

Created on ${new Date().toISOString().split('T')[0]}.
`;
