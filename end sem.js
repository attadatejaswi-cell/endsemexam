
import React from "react";
import "./App.css";

// Product Card Component
function ProductCard(props) {
  return (
    <div className="card">
      <h2>{props.name}</h2>
      <p>Price: ₹{props.price}</p>
    </div>
  );
}

// App Component
function App() {
  return (
    <div>
      <h1>Product List</h1>

      <ProductCard name="Laptop" price={50000} />
      <ProductCard name="Mobile" price={15000} />
      <ProductCard name="Headphones" price={2000} />
      <ProductCard name="Keyboard" price={1000} />
    </div>
  );
}

export default App;
