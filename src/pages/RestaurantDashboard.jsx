import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function RestaurantDashboard() {

  const navigate = useNavigate();

  const [restaurants, setRestaurants] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchRestaurants();
    fetchOrders();

    // 🔥 AUTO REFRESH (VERY IMPORTANT)
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);

  }, []);

  const fetchRestaurants = async () => {
    try {
      const res = await API.get("/restaurants/my/");
      setRestaurants(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/restaurant/");
      setOrders(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      await API.patch(`/orders/${orderId}/status/`, { status });
      fetchOrders();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteRestaurant = async (id) => {
    if (!window.confirm("Delete this restaurant?")) return;

    try {
      await API.delete(`/restaurants/${id}/delete/`);
      fetchRestaurants();
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 STATUS COLOR
  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "gray";
      case "preparing":
        return "orange";
      case "out_for_delivery":
        return "blue";
      case "delivered":
        return "green";
      default:
        return "black";
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h2>🏪 Owner Dashboard</h2>

      {/* CREATE */}
      <button
        onClick={() => navigate("/create-restaurant")}
        style={{
          padding: "10px 15px",
          background: "orange",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          marginBottom: "20px"
        }}
      >
        ➕ Create New Restaurant
      </button>

      {/* RESTAURANTS */}
      <h3>My Restaurants</h3>

      {restaurants.map((r) => (
        <div key={r.id} style={{
          marginTop: "15px",
          padding: "15px",
          border: "1px solid #ddd",
          borderRadius: "10px"
        }}>
          <h3>{r.name}</h3>
          <img src={r.image} alt={r.name} width="200" />
          <p>{r.address}</p>

          <button onClick={() => navigate(`/add-menu/${r.id}`)}>➕ Add Menu</button>
          <button onClick={() => navigate(`/menu/${r.id}`)}>📋 View Menu</button>
          <button onClick={() => deleteRestaurant(r.id)}>🗑 Delete</button>
        </div>
      ))}

      {/* ORDERS */}
      <h3 style={{ marginTop: "30px" }}>Orders</h3>

      {orders.map((order) => (
        <div key={order.id} style={{
          marginTop: "15px",
          padding: "15px",
          border: "1px solid #ddd",
          borderRadius: "10px"
        }}>

          <h4>Order #{order.id}</h4>
          <p>User: {order.username}</p>
          <p>Restaurant: {order.restaurant_name}</p>

          {/* 🔥 STATUS BADGE */}
          <p>
            Status:
            <span style={{
              marginLeft: "10px",
              padding: "5px 10px",
              borderRadius: "10px",
              background: getStatusColor(order.status),
              color: "#fff"
            }}>
              {order.status}
            </span>
          </p>

          <p>Total: ₹{order.total_price}</p>

          <ul>
            {order.items.map((item) => (
              <li key={item.id}>
                {item.food_name} x {item.quantity}
              </li>
            ))}
          </ul>

          {/* 🔥 BUTTONS */}
          <div style={{ marginTop: "10px" }}>

            {order.status === "pending" && (
              <button
                onClick={() => updateStatus(order.id, "preparing")}
                style={{ background: "orange", color: "#fff" }}
              >
                Accept
              </button>
            )}

            {order.status === "preparing" && (
              <button
                onClick={() => updateStatus(order.id, "out_for_delivery")}
                style={{ background: "blue", color: "#fff" }}
              >
                Dispatch
              </button>
            )}

            {order.status === "out_for_delivery" && (
              <button
                onClick={() => updateStatus(order.id, "delivered")}
                style={{ background: "green", color: "#fff" }}
              >
                Delivered
              </button>
            )}

          </div>

        </div>
      ))}

    </div>
  );
}

export default RestaurantDashboard;