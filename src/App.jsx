import "./styles/App.css";
import { useEffect, useState } from "react";
import { getItemDetails, getItems } from "./api.js";

function App() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  // const [itemId, setItemId] = useState(null);
  // const [selectedItem, setSelectedItem] = useState(null);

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

  // useEffect(() => {
  //   const fetchItemDetails = async () => {
  //     try {
  //       const itemDetails = await getItemDetails(itemId);
  //       setSelectedItem(itemDetails);
  //     } catch (err) {
  //       console.error(err);
  //     }
  //   };

  //   fetchItemDetails();
  // }, []);

  return <></>;
}

export default App;
