import { useState } from 'react';
import JSZip from 'jszip';
import { templates, readmeTemplate } from '../data/templates.js';

export default function Templates() {
  const [projectName, setProjectName] = useState('My_Project');
  const [busy, setBusy] = useState(null);

  async function download(t) {
    setBusy(t.id);
    const safe = (projectName || 'My_Project').replace(/[^\w\-]+/g, '_');
    const zip = new JSZip();
    const root = zip.folder(safe);

    for (const path of t.folders) {
      // Place a tiny README so the folder always exists in the zip
      root.file(`${path}/.gitkeep`, '');
    }
    root.file('README.md', readmeTemplate(t.name, safe));

    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${safe}_${t.id}.zip`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setBusy(null);
  }

  return (
    <>
      <header className="page-header">
        <h1>📦 Project Templates</h1>
        <p>Pick a template, name your project, and download a ready-to-import folder structure.</p>
      </header>

      <div className="template-name-row">
        <label htmlFor="pname">Project name</label>
        <input
          id="pname"
          type="text"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          placeholder="My_Project"
          className="search-box"
          style={{ marginBottom: 0, maxWidth: 320 }}
        />
      </div>

      <div className="template-grid">
        {templates.map((t) => (
          <article key={t.id} className="template-card">
            <div className="template-head">
              <span className="template-icon">{t.icon}</span>
              <div>
                <h3 style={{ margin: 0 }}>{t.name}</h3>
                <p style={{ margin: '0.15rem 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{t.desc}</p>
              </div>
            </div>

            <details className="template-tree">
              <summary>{t.folders.length} folders · preview</summary>
              <ul>{t.folders.map((f) => <li key={f}><code>{f}</code></li>)}</ul>
            </details>

            <button
              className="btn primary"
              onClick={() => download(t)}
              disabled={busy === t.id}
            >
              {busy === t.id ? 'Generating…' : '⬇ Download .zip'}
            </button>
          </article>
        ))}
      </div>

      <div className="tip">
        <strong>How to use:</strong> Unzip into your project drive (e.g. <code>D:\Workshop\</code>),
        then in DaVinci open <em>File → Import → Media</em> and point to <code>02_FOOTAGE</code>.
        The Media Pool bins won't be created automatically — see the Folders page for how to mirror them inside Resolve.
      </div>
    </>
  );
}
