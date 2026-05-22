// Curated DaVinci Resolve tutorials, organized by level.
// Edit freely. URLs point to free, well-known creators / official channels.

export const tutorials = {
  basic: [
    {
      title: 'DaVinci Resolve 18 — Beginner Crash Course',
      author: 'Casey Faris',
      url: 'https://www.youtube.com/watch?v=qDHnCFMZ9HA',
      description: 'A friendly 1-hour overview of the entire app — perfect first watch.',
      tags: ['video', 'free', 'overview'],
    },
    {
      title: 'Official Blackmagic Design Training',
      author: 'Blackmagic Design',
      url: 'https://www.blackmagicdesign.com/products/davinciresolve/training',
      description: 'Free official PDF books + sample media. The most thorough intro available.',
      tags: ['official', 'PDF', 'free'],
    },
    {
      title: 'How to Edit Your First Video in DaVinci Resolve',
      author: 'Justin Brown — Primal Video',
      url: 'https://www.youtube.com/watch?v=63Ouf500-AQ',
      description: 'Import → cut → export, the simplest possible end-to-end workflow.',
      tags: ['video', 'free', 'workflow'],
    },
    {
      title: 'Resolve Interface Tour',
      author: 'MrAlexTech',
      url: 'https://www.youtube.com/@MrAlexTech',
      description: 'Channel with hundreds of short, focused beginner explainers.',
      tags: ['channel', 'free'],
    },
  ],
  intermediate: [
    {
      title: 'Editing Faster on the Cut Page',
      author: 'Casey Faris',
      url: 'https://www.youtube.com/results?search_query=casey+faris+cut+page',
      description: 'Source Tape, Sync Bin, Smart Edit — speed up assembly cuts.',
      tags: ['video', 'editing'],
    },
    {
      title: 'Color Grading Basics — Nodes, Scopes, LUTs',
      author: 'Cullen Kelly',
      url: 'https://www.youtube.com/@CullenKelly',
      description: 'Understand serial vs parallel nodes, primaries, and how to read scopes.',
      tags: ['color', 'grading'],
    },
    {
      title: 'Fairlight for Editors',
      author: 'Darren Mostyn',
      url: 'https://www.youtube.com/results?search_query=darren+mostyn+fairlight',
      description: 'Mixing dialogue, music and SFX without leaving Resolve.',
      tags: ['audio', 'fairlight'],
    },
    {
      title: 'Proxy Workflow & Optimized Media',
      author: 'MrAlexTech',
      url: 'https://www.youtube.com/results?search_query=davinci+resolve+proxy+workflow',
      description: 'Edit smoothly on lighter hardware by generating proxies.',
      tags: ['performance', 'proxies'],
    },
    {
      title: 'Keyframing Animation in the Edit Page',
      author: 'Casey Faris',
      url: 'https://www.youtube.com/results?search_query=casey+faris+keyframes',
      description: 'Animate position, scale, opacity and effects with the Inspector.',
      tags: ['animation', 'editing'],
    },
  ],
  advanced: [
    {
      title: 'Advanced Color Grading Techniques',
      author: 'Cullen Kelly',
      url: 'https://www.cullenkelly.com/',
      description: 'Color management, ACES, film emulation and pro node trees.',
      tags: ['color', 'pro'],
    },
    {
      title: 'Fusion VFX & Compositing Course',
      author: 'Bryan Droessler',
      url: 'https://www.youtube.com/@bryandroessler',
      description: 'Deep dive into Fusion: tracking, masks, particles, expressions.',
      tags: ['fusion', 'vfx'],
    },
    {
      title: 'DaVinci Resolve Color Management (DRCM) Explained',
      author: 'Darren Mostyn',
      url: 'https://www.youtube.com/results?search_query=davinci+resolve+color+management',
      description: 'Set up a robust color-managed pipeline for mixed-camera projects.',
      tags: ['color', 'pipeline'],
    },
    {
      title: 'Scripting & Automation with the Resolve API',
      author: 'Blackmagic Forum / Docs',
      url: 'https://www.blackmagicdesign.com/support/family/davinci-resolve-and-fusion',
      description: 'Use the Python/Lua API for batch tasks, custom panels and exports.',
      tags: ['python', 'api', 'pro'],
    },
    {
      title: 'Delivery for Streaming, Broadcast & Cinema',
      author: 'Blackmagic Training',
      url: 'https://www.blackmagicdesign.com/products/davinciresolve/training',
      description: 'Codecs, color spaces, IMF/DCP, HDR delivery essentials.',
      tags: ['delivery', 'pro'],
    },
  ],
};

export const tutorialOrder = [
  { key: 'basic', label: 'Basics', emoji: '🌱' },
  { key: 'intermediate', label: 'Intermediate', emoji: '🚀' },
  { key: 'advanced', label: 'Advanced', emoji: '🎓' },
];
