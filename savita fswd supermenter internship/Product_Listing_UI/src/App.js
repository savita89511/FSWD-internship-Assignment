import React, { useState } from "react";
import ProductCard from "./components/ProductCard";
import Filter from "./components/Filter";
import productsData from "./data/products";
import "./App.css";

function App() {
  const [category, setCategory] = useState("All");

  const filteredProducts =
    category === "All"
      ? productsData
      : productsData.filter(p => p.category === category);

  return (
    <div>
      <h1>Product Listing</h1>
      <Filter setCategory={setCategory} />
      <div className="grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
export default App;