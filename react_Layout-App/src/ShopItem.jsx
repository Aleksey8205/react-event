import React from 'react';

const ShopItem = ({ product }) => {
  return (
    <li style={{ margin: '10px' }}>
      <img src={product.img} alt={product.name} style={{ width: '100px' }} />
      <h3>{product.name}</h3>
      <p>Price: ${product.price}</p>
      <p>Color: {product.color}</p>
    </li>
  );
};

export default ShopItem;