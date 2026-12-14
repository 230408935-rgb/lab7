import React from "react";

import { Link } from "react-router-dom";
import { useCartStore } from "../store/cartStore.js";

export default function Cart() {
  const items = useCartStore((state) => state.items);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clear = useCartStore((state) => state.clear);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return <section><h1>Your cart</h1><p>Your cart is empty.</p><Link to="/products">Browse products</Link></section>;
  }

  return (
    <section>
      <h1>Your cart</h1>
      <div className="cart-list">
        {items.map((item) => (
          <article className="cart-item" key={item.id}>
            <div><h3>{item.title}</h3><p>${item.price.toFixed(2)} each</p></div>
            <label className="quantity-control">
              Quantity
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(event) => setQuantity(item.id, Number(event.target.value))}
              />
            </label>
            <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            <button className="danger-button" onClick={() => removeItem(item.id)}>Remove</button>
          </article>
        ))}
      </div>
      <div className="cart-summary">
        <h2>Total: ${total.toFixed(2)}</h2>
        <button className="danger-button" onClick={clear}>Clear cart</button>
      </div>
    </section>
  );
}