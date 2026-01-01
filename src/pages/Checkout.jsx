import { useState } from "react";
import { apiRequest } from "../api/api";
import { getToken } from "../utils/auth";

function Checkout() {
  const [message, setMessage] = useState("");
  const token = getToken();

  const checkout = async () => {
    if (!token) {
      setMessage("Please login first");
      return;
    }

    // Step 1: Create payment intent
    const checkoutRes = await apiRequest("/checkout", "POST", null, token);

    if (!checkoutRes.clientSecret) {
      setMessage(checkoutRes.message || "Checkout failed");
      return;
    }

    // Step 2: Simulate payment success (frontend-only)
    const orderRes = await apiRequest(
      "/orders",
      "POST",
      {
        paymentId: "pi_test_success",
        amount: checkoutRes.amount
      },
      token
    );

    setMessage(orderRes.message || "Order placed");
  };

  return (
    <div>
      <h2>💳 Checkout</h2>

      <button onClick={checkout}>Pay & Place Order</button>

      {message && <p className="success">{message}</p>}
    </div>
  );
}

export default Checkout;
