import "./styles/App.css";
import { useEffect, useState, useContext } from "react";
import { getItemDetails, getItems } from "./api.js";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const ThemeContext = createContext();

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
        <Routes>
          <Route path="/" element={} />
          <Route path="/favorites" element={} />
          <Route path="/items/:id" element={} />
          <Route path="/not-found" element={} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
