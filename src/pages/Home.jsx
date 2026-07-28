import SearchBar from "../components/SearchBar.jsx";

function Home({ onSearch }) {
  return (
    <main>
      <h1>Product Search</h1>

      {/* The SearchBar sends the user's search text back to App.jsx. */}
      <SearchBar onSearch={onSearch} />
    </main>
  );
}

export default Home;
