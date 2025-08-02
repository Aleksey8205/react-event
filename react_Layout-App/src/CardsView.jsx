import React from "react";
import ShopCard from "./ShopCard";

const CardsView = ({ cards }) => {
    return (
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
      {cards.map((card, index) => (
        <ShopCard key={index} product={card} />
      ))}
    </div>
    )
}

export default CardsView;