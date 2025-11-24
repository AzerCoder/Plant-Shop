import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header() {
  const count = useSelector(state => state.cart.items.reduce((s, i) => s + i.quantity, 0));
  const location = useLocation();
  return (
    <header className="site-header">
      <div className="header-left">
        <Link to="/" className="brand">
          <div className="brand-logo" />
          GreenThumb
        </Link>
      </div>
      <nav className="header-nav">
        {location.pathname !== "/" && <Link to="/">Products</Link>}
        {location.pathname !== "/cart" && <Link to="/cart">Cart</Link>}
        <Link to="/cart" className="cart-link" aria-label="Cart">
          🛒 <span className="cart-count">{count}</span>
        </Link>
      </nav>
    </header>
  );
}
