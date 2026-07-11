import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Orders = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await axios.post(
          `${backendUrl}/api/order/userorders`,
          {},
          { headers: { token } }
        );
        if (res.data.success) setOrders(res.data.orders);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, [backendUrl, token]);

  if (!token) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <p className="text-ink/60 mb-4">Log in to see your order history.</p>
        <Link to="/login" className="text-sm underline">Log in</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-14">
      <h1 className="font-display text-4xl mb-10">Your orders</h1>

      {loading ? (
        <p className="text-sm text-ink/50">Loading orders…</p>
      ) : orders.length === 0 ? (
        <p className="text-sm text-ink/50">You haven't placed any orders yet.</p>
      ) : (
        <div className="space-y-8">
          {orders.map((order) => (
            <div key={order._id} className="border border-line p-6">
              <div className="flex justify-between text-sm mb-4 pb-4 border-b border-line">
                <span>Order #{order._id.slice(-6)}</span>
                <span className="text-ink/60">{new Date(order.date).toLocaleDateString()}</span>
                <span className="font-semibold">{order.status}</span>
              </div>
              <div className="space-y-3">
                {order.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm text-ink/70">
                    <span>{item.name} × {item.quantity} ({item.size})</span>
                    <span>{currency}{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-sm font-semibold mt-4 pt-4 border-t border-line">
                <span>Total</span>
                <span>{currency}{order.amount}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
