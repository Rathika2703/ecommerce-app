import { useState } from "react";

function App() {

  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
    },
    {
      id: 2,
      name: "Mobile",
      price: 20000,
    },
    {
      id: 3,
      name: "Headphones",
      price: 3000,
    },
  ];

  const [cart, setCart] = useState([]);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>E-Commerce Store 🛒</h1>

      <h2>Cart Items: {cart.length}</h2>

      <h2>Total Price: ₹ {totalPrice}</h2>

      <button
        onClick={() => alert("Order Placed Successfully 🎉")}
      >
        Checkout
      </button>

      {cart.map((item, index) => (
        <div key={index}>
          <p>
            {item.name} - ₹ {item.price}
          </p>
        </div>
      ))}

      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid black",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h2>{product.name}</h2>

          <p>₹ {product.price}</p>

          <button onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;