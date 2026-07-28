import React from "react";
import Item from './Item';
const ItemList = ({ items = [], onAddToFavorites}) => {
    if (!items || items.length === 0) {
        return (
            <div></div> className="no-items-message"
            <p>No Items found matching your criteria</p>
            </div>
        )
    }
    return (
        <div>
            className="item-ist-container"
            {
                items.map((singleItem) => (
                    <item
                    key={singleItem.id}
                    item={singleItem}
                    onAddToFavorites={onAddToFavorites} />
                ))
            }
        </div>
    )
}
export default ItemList;