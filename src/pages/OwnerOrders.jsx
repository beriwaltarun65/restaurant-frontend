import { useEffect, useState } from "react";
import API from "../api/axios";

function OwnerOrders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();

    const interval = setInterval(fetchOrders, 8000);
    return () => clearInterval(interval);

  }, []);

  // ✅ FIXED URL
  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/owner/orders/");
      setOrders(res.data);
    } catch (err) {
      console.log("FETCH ERROR:", err.response?.data || err);
    }
  };

  // ✅ FIXED URL
  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/orders/owner/orders/${id}/status/`, { status });
      fetchOrders();
    } catch (err) {
      console.log("STATUS ERROR:", err.response?.data || err);
    }
  };

  // 🎨 Status color
  const getStatusStyle = (status) => {
    const styles = {
      pending: { background: "#ffe5e5", color: "red" },
      preparing: { background: "#fff4e6", color: "orange" },
      out_for_delivery: { background: "#e6ffe6", color: "green" },
      delivered: { background: "#d4edda", color: "darkgreen" },
    };
    return styles[status] || {};
  };

  // 🔥 Next action button
  const renderButton = (order) => {

    const status = order.status;

    if (status === "pending") {
      return (
        <button onClick={() => updateStatus(order.id, "preparing")}>
          👨‍🍳 Start Preparing
        </button>
      );
    }

    if (status === "preparing") {
      return (
        <button onClick={() => updateStatus(order.id, "out_for_delivery")}>
          🚚 Out for Delivery
        </button>
      );
    }

    if (status === "out_for_delivery") {
      return (
        <button onClick={() => updateStatus(order.id, "delivered")}>
          🎉 Mark Delivered
        </button>
      );
    }

    if (status === "delivered") {
      return (
        <button disabled style={{ background: "gray", color: "#fff" }}>
          ✔ Completed
        </button>
      );
    }
  };

  return (
    <div style={{
      padding: "20px",
      background: "#f5f5f5",
      minHeight: "100vh"
    }}>

      <h2 style={{ marginBottom: "20px" }}>📦 Owner Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            style={{
              background: "#fff",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "15px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
            }}
          >

            {/* Header */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}>
              <h3>Order #{order.id}</h3>

              <span style={{
                padding: "5px 12px",
                borderRadius: "20px",
                fontWeight: "bold",
                textTransform: "capitalize",
                ...getStatusStyle(order.status)
              }}>
                {order.status.replace("_", " ")}
              </span>
            </div>

            <p><b>👤 User:</b> {order.username}</p>
            <p><b>🏪 Restaurant:</b> {order.restaurant_name}</p>
            <p><b>💰 Total:</b> ₹{order.total_price}</p>

            <hr />

            {/* Items */}
            <h4>🍽 Items:</h4>
            {order.items.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "5px 0"
                }}
              >
                <span>{item.food_name} × {item.quantity}</span>
                <span>₹{item.price}</span>
              </div>
            ))}

            <hr />

            {/* Action Button */}
            <div style={{ marginTop: "10px" }}>
              {renderButton(order)}
            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default OwnerOrders;