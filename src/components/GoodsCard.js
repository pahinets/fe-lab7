import React from 'react';

function GoodsCard({ image, name, price }) {
  return (
    <article className="goods-card" aria-label={name}>
      <img src={image} alt={name} width="300" height="220" />
      <h3>{name}</h3>
      <p>Ціна: {price} грн</p>
    </article>
  );
}

export default GoodsCard;
