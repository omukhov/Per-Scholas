import SearchBar from "../components/SearchBar.jsx";

function Home({ query = "", setQuery }) {
  return (
    <main>
      <h1>Product Search</h1>

      {/* Pass the current query and update function to SearchBar */}
      <SearchBar query={query} setQuery={setQuery} />
    </main>
  );
}

export default Home;