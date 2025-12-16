import "./SearchBar.css";

export default function SearchBar({ searchQuery, onSearch }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by hotel name or ID"
        value={searchQuery}
        onChange={(e) => onSearch(e.target.value)}
        className="search-input"
      />
    </div>
  );
}
