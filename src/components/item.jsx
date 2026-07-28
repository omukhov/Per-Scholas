import React from "react";
import { useNavigate } from 'react-router-dom';
const Item = ({ item, onAddToFavorites }) => {
    const navigate = useNavigate();
    const handleCardClick = (e) => {
        // prevents navigating if thr user clicks the favorite button
        if (e.target.closest('BUTTON')) return;
        // Navigate to the details page using the items unique id
        navigate(`/ItemDetails/${item.id}`);
    }


return (
    <div
    classname="item-card"
    onClick={handleCardClick}>
    <h3>{item.name || "unnamed Item"}</h3>
    <p>{item.description || "No Description available"}</p>
    <button onClick={() => onAddToFavorites(item)}></button>
</div>
);
};
export default Item;