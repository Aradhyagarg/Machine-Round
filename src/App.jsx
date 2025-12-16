import { useState, useEffect } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import FilterChips from "./components/FilterChips";
import HotelList from "./components/HotelList";
import Modal from "./components/Modal";
import { fetchHotels } from "./services/api";

function App() {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [sortByPrice, setSortByPrice] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("hotelFavorites");
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  useEffect(() => {
    fetchHotels()
      .then((data) => {
        setHotels(data);
        setFilteredHotels(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...hotels];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (h) =>
          h.name.toLowerCase().includes(q) ||
          h.id.toString().includes(searchQuery)
      );
    }

    if (showFavoritesOnly) {
      result = result.filter((h) => favorites.includes(h.id));
    }

    if (sortByPrice) {
      result.sort((a, b) => a.price - b.price);
    }

    setFilteredHotels(result);
  }, [hotels, searchQuery, showFavoritesOnly, sortByPrice, favorites]);

  const toggleFavorite = (id) => {
    const newFavs = favorites.includes(id)
      ? favorites.filter((fid) => fid !== id)
      : [...favorites, id];
    setFavorites(newFavs);
    localStorage.setItem("hotelFavorites", JSON.stringify(newFavs));
  };

  return (
    <div className="app">
      <header className="sticky-header">
        <SearchBar searchQuery={searchQuery} onSearch={setSearchQuery} />
        <FilterChips
          showFavoritesOnly={showFavoritesOnly}
          sortByPrice={sortByPrice}
          onFavoritesToggle={() => setShowFavoritesOnly((prev) => !prev)}
          onSortToggle={() => setSortByPrice((prev) => !prev)}
        />
      </header>

      <main className="app-content">
        <HotelList
          hotels={filteredHotels}
          favorites={favorites}
          onFavoriteToggle={toggleFavorite}
          onHotelClick={setSelectedHotel}
          loading={loading}
        />
      </main>

      {selectedHotel && (
        <Modal hotel={selectedHotel} onClose={() => setSelectedHotel(null)} />
      )}
    </div>
  );
}

export default App;
