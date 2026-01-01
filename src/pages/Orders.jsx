import { useEffect, useState } from "react";
import { apiRequest } from "../api/api";
import { getToken, logout } from "../utils/auth";
import { useNavigate } from "react-router-dom";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = getToken();

  useEffect(() => {
    const loadOrders = async () => {
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const data = await apiRequest("/orders/my", "GET", null, token);

        if (Array.isArray(data)) {
          setOrders(data);
        } else {
          setOrders([]);
        }
      } catch (err) {
        logout();
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (loading) return <p>Loading orders...</p>;
  if (orders.length === 0) return <p>No orders found</p>;

  return (
    <div>
      <h2>My Orders</h2>
      <ul>
        {orders.map((o) => (
          <li key={o._id}>
            <p>ID: {o._id}</p>
            <p>Total: ₹{o.totalAmount}</p>
            <p>Status: {o.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Orders;
