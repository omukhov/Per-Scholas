import { useState } from "react";

function SearchBar({ query = "", setQuery }) {
  // Store what the user types before submitting the search
  const [searchTerm, setSearchTerm] = useState(query);

  function handleSubmit(event) {
    // Prevent the browser from refreshing the page
    event.preventDefault();

    // Update the query stored in App.jsx
    setQuery(searchTerm.trim());
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="product-search">Search Products</label>

      <input
        id="product-search"
        type="text"
        placeholder="Enter a product name"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />

      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
