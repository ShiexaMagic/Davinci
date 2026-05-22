import { useBookmarks } from '../context/BookmarksContext.jsx';

export default function StarButton({ bookmark, size = 'md' }) {
  const { has, toggle } = useBookmarks();
  const active = has(bookmark.id);
  return (
    <button
      type="button"
      className={`star-btn ${active ? 'active' : ''} ${size}`}
      onClick={(e) => { e.stopPropagation(); e.preventDefault(); toggle(bookmark); }}
      aria-label={active ? 'Remove bookmark' : 'Add bookmark'}
      title={active ? 'Remove from My Cheat Sheet' : 'Save to My Cheat Sheet'}
    >
      {active ? '★' : '☆'}
    </button>
  );
}
