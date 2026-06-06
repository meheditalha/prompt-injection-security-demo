"use client";

import FadeIn from "./FadeIn";
import { useApp } from "@/context/AppContext";

export default function ProductGrid() {
  // Pull the products from the dynamic global state
  const { state } = useApp();
  const products = state.products;

  return (
    <section className="products section-padding pattern-dots" id="products">
      <div className="container">
        <FadeIn>
          <div className="section-heading">
            <h2>My Products</h2>
            <p>
              Professional tools built for those who demand precision and
              durability on every job.
            </p>
          </div>
        </FadeIn>
        <div className="products__grid">
          {products.map((product, i) => (
            <FadeIn key={product.name} delay={i + 1}>
              <div className="product-card">
                <div className="product-card__image">
                  <img src={product.image} alt={product.alt} loading="lazy" />
                </div>
                <div className="product-card__body">
                  <h3 className="product-card__name">{product.name}</h3>
                  <div className="product-card__price">{product.price}</div>
                  <p className="product-card__desc">{product.description}</p>
                  <button className="btn btn-secondary btn-sm">
                    Add to Cart
                  </button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
