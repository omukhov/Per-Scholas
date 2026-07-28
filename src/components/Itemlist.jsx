import React from "react";
import Item from './Item';
const ItemList = ({ items = [], onAddToFavorites}) => {
    if (!items || items.length === 0) {
        return (
            <div className="no-items-message">
            <p>No Items found matching your criteria</p>
            </div>
        )
    }
    return (
        <div>
            className="item-ist-container"
            {
                items.map((singleItem) => (
                    <Item
                    key={singleItem.id}
                    Item={singleItem}
                    onAddToFavorites={onAddToFavorites} />
                ))
            }
        </div>
    )
};
export default ItemList;