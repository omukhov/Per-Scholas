import SearchBar from "../components/SearchBar.jsx";
import ItemList from "../components/ItemList.jsx";

function Home({
  items = [],
  onSearch,
  onAddToFavorites,
}) {
  return (
    <main>
      <h1>Product Search</h1>

      {/* SearchBar sends the user's search text back to App.jsx */}
      <SearchBar onSearch={onSearch} />

      {/* ItemList displays all products received from App.jsx */}
      <ItemList
        items={items}
        onAddToFavorites={onAddToFavorites}
      />
    </main>
  );
}

export default Home;