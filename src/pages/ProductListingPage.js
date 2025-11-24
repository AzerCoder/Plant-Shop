import React from "react";
import products from "../data/products";
import CategoryGroup from "../components/CategoryGroup";

export default function ProductListingPage() {
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <main className="page container">
      <section className="landing">
        <div className="landing-bg" />
        <div className="landing-content">
          <h1>Bring nature home</h1>
          <p className="company-paragraph">
            GreenThumb provides carefully selected houseplants to brighten your home and improve air quality.
          </p>
          <a className="btn-large" href="#products">Get Started</a>
        </div>
      </section>

      <section id="products" className="products">
        <h2>Shop Plants</h2>
        {categories.map(cat => {
          const prods = products.filter(p => p.category === cat);
          return <CategoryGroup key={cat} title={cat} products={prods} />;
        })}
      </section>
    </main>
  );
}
