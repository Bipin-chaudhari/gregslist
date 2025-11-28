import React, { useState, useEffect } from "react";
import ListingsContainer from "./components/ListingsContainer";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [listings, setListings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    fetch("http://localhost:6001/listings")
      .then((r) => r.json())
      .then((data) => setListings(data));
  }, []);

  function handleDelete(id) {
    fetch(`http://localhost:6001/listings/${id}`, { method: "DELETE" })
      .then(() => setListings(listings.filter((item) => item.id !== id)));
  }

  function toggleFavorite(id) {
    setListings(
      listings.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  }

  const filteredListings =
    listings.filter((item) =>
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );

  return (
    <div className="App">
      <h1>Gregslist</h1>
      <SearchBar inputValue={inputValue} setInputValue={setInputValue} onSearch={setSearchTerm} />
      <ListingsContainer
        listings={filteredListings}
        onDelete={handleDelete}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  );
}

export default App;
