import React from "react";
import ProductCard from "./ProductCard";

export default function CategoryGroup({ title, products }) {
  return (
    <section className="category">
      <h3>{title}</h3>
      <div className="grid">
        {products.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
