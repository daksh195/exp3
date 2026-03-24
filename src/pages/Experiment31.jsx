import React from "react";
import ProductCard from "../components/ProductCard";

export default function Experiment31() {
  return (
    <>
      <h1>Experiment 3.1 – Product Cards</h1>

      <div className="grid">
        <ProductCard name="Laptop" price={55000} desc="High performance laptop" inStock={true} />
        <ProductCard name="Smartphone" price={25000} desc="Latest Android smartphone" inStock={true} />
        <ProductCard name="Headphones" price={3000} desc="Noise cancelling headphones" inStock={false} />
        <ProductCard name="Smart Watch" price={12000} desc="Fitness tracking watch" inStock={true} />
        <ProductCard name="Tablet" price={20000} desc="Portable tablet device" inStock={true} />
        <ProductCard name="Camera" price={45000} desc="DSLR camera" inStock={false} />
</div>
    </>
  );
}