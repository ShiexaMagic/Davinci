import { Link } from 'react-router-dom';

const sections = [
  {
    icon: '📁',
    title: 'Folder Structure',
    desc: 'A clean, color-coded project hierarchy you can copy for every workshop project.',
    to: '/folders',
    cta: 'Open guide →',
  },
  {
    icon: '⌨️',
    title: 'Keyboard Shortcuts',
    desc: 'Searchable shortcuts for every Resolve page, with Mac/Windows toggle.',
    to: '/shortcuts',
    cta: 'Browse shortcuts →',
  },
  {
    icon: '🎯',
    title: 'Shortcut Quiz',
    desc: 'Practice the shortcuts you keep forgetting. Tracks your score and streak.',
    to: '/quiz',
    cta: 'Start quiz →',
  },
  {
    icon: '🖨️',
    title: 'Printable Cheat Sheet',
    desc: 'A single-page version of the most-used shortcuts — print or save as PDF.',
    to: '/cheatsheet',
    cta: 'Open cheat sheet →',
  },
  {
    icon: '✅',
    title: 'Quick-Start Checklist',
    desc: 'Your first 10 minutes in a new project — tickable, saved in your browser.',
    to: '/checklist',
    cta: 'Open checklist →',
  },
  {
    icon: '📖',
    title: 'Glossary',
    desc: 'Plain-English definitions for nodes, qualifiers, LUTs, buses and more.',
    to: '/glossary',
    cta: 'Browse terms →',
  },
  {
    icon: '🩺',
    title: 'Troubleshooting',
    desc: 'Common DaVinci problems with their cause and fix. Search by symptom.',
    to: '/troubleshooting',
    cta: 'See fixes →',
  },
  {
    icon: '🎓',
    title: 'Tutorials',
    desc: 'Hand-picked links from beginner crash courses to advanced color & Fusion.',
    to: '/tutorials',
    cta: 'See tutorials →',
  },
  {
    icon: '⌨️',
    title: 'Visual Keyboard Map',
    desc: 'A full keyboard with every DaVinci function color-coded by category.',
    to: '/keyboard-map',
    cta: 'Explore map →',
  },
  {
    icon: '🗺️',
    title: 'Page Tours',
    desc: 'Annotated layouts of all 7 Resolve pages — what each panel does, in plain English.',
    to: '/page-tours',
    cta: 'Take a tour →',
  },
  {
    icon: '📦',
    title: 'Project Templates',
    desc: 'Download ready-made folder structures for shorts, YouTube, weddings, docs and more.',
    to: '/templates',
    cta: 'Get a template →',
  },
  {
    icon: '🧠',
    title: 'Workflow Simulator',
    desc: 'Drag mock clips into the right bins. Practice file discipline before it bites you.',
    to: '/simulator',
    cta: 'Play sim →',
  },
  {
    icon: '📤',
    title: 'Render Preset Picker',
    desc: 'Pick where you\'re uploading; get the exact Deliver settings to type in.',
    to: '/render-presets',
    cta: 'Pick preset →',
  },
  {
    icon: '🔥',
    title: 'Daily 5',
    desc: 'Five fresh shortcut questions every day. Build a streak, build muscle memory.',
    to: '/daily',
    cta: 'Today\'s set →',
  },
  {
    icon: '★',
    title: 'My Cheat Sheet',
    desc: 'Star anything across the site — they collect here for printing or revision.',
    to: '/bookmarks',
    cta: 'Open bookmarks →',
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="hero-eyebrow">TPMM School · Video Program</span>
        <h1>
          DaVinci <span className="grad">Workshop</span>
        </h1>
        <p>
          A companion site for students of the Tbilisi Photography &amp; Multimedia Museum
          one-year <em>Exploring the Language of Moving Images</em> program. Folder discipline,
          keyboard shortcuts, and tutorials — tailored to the DaVinci Resolve sessions led by
          Christian Barani.
        </p>
        <div className="hero-meta">
          <div className="hero-meta-block">
            <span className="label">Programme</span>
            <span className="value">Video Program · 12 months</span>
          </div>
          <div className="hero-meta-block">
            <span className="label">Tool</span>
            <span className="value">DaVinci Resolve 19</span>
          </div>
          <div className="hero-meta-block">
            <span className="label">Location</span>
            <span className="value">TPMM Mediatheque · Tbilisi</span>
          </div>
        </div>
      </section>

      <div className="cards">
        {sections.map((s) => (
          <Link key={s.to} to={s.to} className="card" style={{ color: 'inherit' }}>
            <div className="card-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{s.cta}</span>
          </Link>
        ))}
      </div>

      <section style={{ marginTop: '2.5rem' }}>
        <h2>How to use this site</h2>
        <ul>
          <li>Toggle <strong>Mac / Windows</strong> in the top bar — every shortcut updates instantly.</li>
          <li>Use the <strong>search bar</strong> on the Shortcuts page to jump to any action.</li>
          <li>Open <strong>Cheat Sheet</strong> and press <code>Ctrl/Cmd + P</code> to print.</li>
          <li>Edit content under <code>src/data/</code> to tailor it to your workshop.</li>
        </ul>
      </section>
    </>
  );
}
