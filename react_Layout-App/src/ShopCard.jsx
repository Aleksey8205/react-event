import React from 'react';

const ShopCard = ({ product }) => {
  return (
    <div style={{ width: '200px', margin: '10px' }}>
      <img src={product.img} alt={product.name} style={{ width: '100%' }} />
      <h3>{product.name}</h3>
      <p>Price: ${product.price}</p>
      <p>Color: {product.color}</p>
    </div>
  );
};

export default ShopCard;