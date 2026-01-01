import { useEffect, useState } from "react";
import { apiRequest } from "../api/api";
import { getToken } from "../utils/auth";

function Cart() {
  const [cart, setCart] = useState(null);
  const token = getToken();

  const loadCart = async () => {
    const data = await apiRequest("/cart", "GET", null, token);
    setCart(data);
  };

  const removeItem = async (productId) => {
    await apiRequest(`/cart/remove/${productId}`, "DELETE", null, token);
    loadCart();
  };

  const clearCart = async () => {
    await apiRequest("/cart/clear", "DELETE", null, token);
    loadCart();
  };

  useEffect(() => {
    loadCart();
  }, []);

  if (!cart || !cart.items || cart.items.length === 0) {
    return <p className="muted page">🛒 Your cart is empty</p>;
  }

  const total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="page">
      <h2>🛒 My Cart</h2>

      <ul>
        {cart.items.map((item) => (
          <li key={item.product._id} className="product-card">
            <h3>{item.product.name}</h3>
            <span className="price">₹{item.product.price}</span>
            <span className="muted">Quantity: {item.quantity}</span>

            <button
              className="danger"
              onClick={() => removeItem(item.product._id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="cart-actions">
        <p className="cart-total">Total: ₹{total}</p>

        <button className="danger" onClick={clearCart}>
          Clear Cart
        </button>
      </div>
    </div>
  );
}

export default Cart;
