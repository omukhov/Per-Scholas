import "./styles/App.css";
import { useEffect, useState } from "react";
import { getItemDetails, getItems } from "./api.js";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useTheme } from "./components/ThemeContext.jsx";

function App() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [favoriteItems, setFavoriteItems] = useState([]);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const data = await getItems(query);
        setItems(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchItems();
  }, [query]);

  return (
    <>
      <BrowserRouter>
        <div className={theme}>
          <button onClick={toggleTheme}>Change Theme</button>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/favorites"
              element={<Favorites favoriteItems={favoriteItems} />}
            />
            <Route path="/items/:id" element={<ItemDetails />} />
            <Route path="/not-found" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;
