import React, { useEffect, useState } from "react";
import API from "../api/axios";

function MyOrders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();

    const interval = setInterval(fetchOrders, 5000); // 🔥 faster update
    return () => clearInterval(interval);

  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/my/");
      setOrders(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const steps = ["pending", "preparing", "out_for_delivery", "delivered"];

  const getStep = (status) => steps.indexOf(status);

  const getColor = (stepIndex, current) => {
    return stepIndex <= current ? "green" : "#ccc";
  };

  if (loading) {
    return <h2 style={{ padding: "20px" }}>Loading orders...</h2>;
  }

  return (
    <div style={{
      padding: "20px",
      background: "#f5f5f5",
      minHeight: "100vh"
    }}>

      <h2>📦 My Orders</h2>

      {orders.length === 0 && (
        <p style={{ marginTop: "20px" }}>No orders found</p>
      )}

      {orders.map((order) => {

        const current = getStep(order.status);

        return (
          <div
            key={order.id}
            style={{
              background: "#fff",
              margin: "15px 0",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
            }}
          >

            <h3>Order #{order.id}</h3>

            <p><b>🏪 Restaurant:</b> {order.restaurant_name}</p>

            <p><b>💰 Total:</b> ₹{order.total_price}</p>

            <p>
              <b>📅 Date:</b>{" "}
              {new Date(order.created_at).toLocaleString()}
            </p>

            {/* 🔥 STATUS BADGE */}
            <span style={{
              padding: "6px 12px",
              borderRadius: "20px",
              background:
                order.status === "delivered" ? "green" :
                order.status === "out_for_delivery" ? "blue" :
                order.status === "preparing" ? "orange" : "gray",
              color: "#fff",
              fontSize: "14px"
            }}>
              {order.status.replaceAll("_", " ")}
            </span>

            {/* 🔥 HORIZONTAL TIMELINE */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "20px"
            }}>

              {steps.map((step, index) => (
                <div key={step} style={{ textAlign: "center", flex: 1 }}>

                  <div style={{
                    height: "10px",
                    width: "10px",
                    borderRadius: "50%",
                    margin: "0 auto",
                    background: getColor(index, current)
                  }} />

                  <p style={{
                    marginTop: "5px",
                    fontSize: "12px",
                    color: getColor(index, current)
                  }}>
                    {step.replaceAll("_", " ")}
                  </p>

                </div>
              ))}

            </div>

            <hr />

            {/* 🍽 Items */}
            <h4>Items:</h4>

            {order.items.map((item) => (
              <div key={item.id} style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "5px"
              }}>
                <span>🍔 {item.food_name} × {item.quantity}</span>
                <span>₹{item.price}</span>
              </div>
            ))}

          </div>
        );
      })}

    </div>
  );
}

export default MyOrders;