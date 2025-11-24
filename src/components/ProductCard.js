import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const inCart = useSelector(state => state.cart.items.some(i => i.id === product.id));
  const handleAdd = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.name} className="thumb" />
      <div className="product-info">
        <h4>{product.name}</h4>
        <p className="price">${product.price.toFixed(2)}</p>
        <button className="btn" onClick={handleAdd} disabled={inCart}>
          {inCart ? "Added" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
