import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getItemDetails } from "../api";

function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    async function loadItem() {
      const data = await getItemDetails(id);
      setItem(data);
    }

    loadItem();
  }, [id]);

  if (!item) {
    return <p>Loading...</p>;
  }

  return <p>{item.description}</p>;
}

export default ItemDetails;