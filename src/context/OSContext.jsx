import { createContext, useContext, useEffect, useState } from 'react';

const OSContext = createContext(null);

function detectOS() {
  if (typeof navigator === 'undefined') return 'win';
  const p = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();
  if (p.includes('mac')) return 'mac';
  return 'win';
}

export function OSProvider({ children }) {
  const [os, setOs] = useState(() => {
    if (typeof window === 'undefined') return 'win';
    const saved = localStorage.getItem('os');
    if (saved === 'mac' || saved === 'win') return saved;
    return detectOS();
  });

  useEffect(() => { localStorage.setItem('os', os); }, [os]);

  return (
    <OSContext.Provider value={{ os, setOs }}>
      {children}
    </OSContext.Provider>
  );
}

export const useOS = () => useContext(OSContext);
