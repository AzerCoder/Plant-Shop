import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increase, decrease, removeItem } from "../features/cartSlice";
import { Link } from "react-router-dom";

export default function CartPage() {
  const items = useSelector(s => s.cart.items);
  const dispatch = useDispatch();

  const totalItems = items.reduce((s, i) => s + i.quantity, 0);
  const totalCost = items.reduce((s, i) => s + i.quantity * i.price, 0);

  return (
    <main className="page container">
      <h2>Your Cart</h2>
      <div className="cart-summary">
        <p>Total plants: <strong>{totalItems}</strong></p>
        <p>Total cost: <strong>${totalCost.toFixed(2)}</strong></p>
      </div>

      <div className="cart-list">
        {items.length === 0 && <p>Your cart is empty.</p>}
        {items.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.thumbnail} alt={item.name} className="cart-thumb" />
            <div className="cart-info">
              <h4>{item.name}</h4>
              <p>Unit price: ${item.price.toFixed(2)}</p>
            </div>
            <div className="cart-controls">
              <button className="small" onClick={() => dispatch(increase(item.id))}>+</button>
              <span className="qty">{item.quantity}</span>
              <button className="small" onClick={() => dispatch(decrease(item.id))}>−</button>
              <button className="delete" onClick={() => dispatch(removeItem(item.id))}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-actions">
        <Link to="/" className="btn">Continue Shopping</Link>
        <button className="btn" onClick={() => alert("Checkout Coming Soon!")}>Checkout</button>
      </div>
    </main>
  );
}
