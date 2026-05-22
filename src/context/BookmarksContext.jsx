import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const BookmarksContext = createContext(null);
const STORAGE_KEY = 'bookmarks-v1';

// A bookmark = { id, type: 'shortcut'|'glossary'|'trouble', label, meta? }
export function BookmarksProvider({ children }) {
  const [items, setItems] = useState(() => {
    if (typeof window === 'undefined') return [];
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const has = useCallback((id) => items.some((b) => b.id === id), [items]);

  const toggle = useCallback((bookmark) => {
    setItems((prev) =>
      prev.some((b) => b.id === bookmark.id)
        ? prev.filter((b) => b.id !== bookmark.id)
        : [...prev, bookmark]
    );
  }, []);

  const remove = useCallback((id) => {
    setItems((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  return (
    <BookmarksContext.Provider value={{ items, has, toggle, remove, clear }}>
      {children}
    </BookmarksContext.Provider>
  );
}

export const useBookmarks = () => useContext(BookmarksContext);
