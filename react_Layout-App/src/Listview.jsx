import React from 'react';
import ShopItem from './ShopItem';

const ListView = ({ items }) => {
  return (
    <ul>
      {items.map((item, index) => (
        <ShopItem key={index} product={item} />
      ))}
    </ul>
  );
};

export default ListView;