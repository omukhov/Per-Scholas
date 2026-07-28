import { useState } from "react";

function SearchBar({ onSearch }) {
  // This state stores the words entered in the search box
  const [searchTerm, setSearchTerm] = useState("");

  function handleSubmit(event) {
    // Prevent the form from refreshing the browser page
    event.preventDefault();

    // Send the search words to the parent component
    onSearch(searchTerm);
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