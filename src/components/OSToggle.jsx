import { useOS } from '../context/OSContext.jsx';

export default function OSToggle() {
  const { os, setOs } = useOS();
  return (
    <div className="os-toggle" role="group" aria-label="Operating system">
      <button
        className={os === 'mac' ? 'active' : ''}
        onClick={() => setOs('mac')}
        aria-pressed={os === 'mac'}
      >
         Mac
      </button>
      <button
        className={os === 'win' ? 'active' : ''}
        onClick={() => setOs('win')}
        aria-pressed={os === 'win'}
      >
        ⊞ Windows
      </button>
    </div>
  );
}
