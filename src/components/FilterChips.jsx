import "./FilterChips.css";

function FilterChips({
  showFavoritesOnly,
  sortByPrice,
  onFavoritesToggle,
  onSortToggle,
}) {
  return (
    <div className="filter-chips">
      <button
        className={`chip ${showFavoritesOnly ? "chip-active" : ""}`}
        onClick={onFavoritesToggle}
      >
        Favourite
      </button>
      <button
        className={`chip ${sortByPrice ? "chip-active" : ""}`}
        onClick={onSortToggle}
      >
        Price
      </button>
    </div>
  );
}

export default FilterChips;
