import React from 'react'

export const ProductCard = () => {
  return (
       <article className="product-card">
      <div className="product-card__image" aria-hidden="true">
        <span>Product Image</span>
      </div>

      <div className="product-card__content">
        <p className="product-card__tag">New Arrival</p>

        <h2 className="product-card__title">Classic Sneakers</h2>

        <p className="product-card__description">
          Lightweight everyday sneakers with a clean look and a comfortable fit.
        </p>

        <div className="product-card__footer">
          <span className="product-card__price">$79.00</span>

          <button
            className="product-card__button"
            type="button"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
};
    <div>ProductCard</div>
  

export default ProductCard;
