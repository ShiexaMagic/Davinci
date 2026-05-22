export default function SearchBar({ value, onChange, placeholder = 'Search…' }) {
  return (
    <input
      type="search"
      className="search-box no-print"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label="Search shortcuts"
    />
  );
}
