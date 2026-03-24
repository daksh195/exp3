import React from "react";

export default function ProductCard({ name, price, desc, inStock }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <h3>₹{price}</h3>
      <p>{desc}</p>

      <p className={inStock ? "stock" : "out"}>
        {inStock ? "In Stock" : "Out of Stock"}
      </p>

      <button disabled={!inStock}>
        {inStock ? "Buy Now" : "Unavailable"}
      </button>
    </div>
  );
}