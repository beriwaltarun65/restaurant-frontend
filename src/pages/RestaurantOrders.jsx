import React, { useEffect, useState } from "react";
import API from "../api/axios";

function RestaurantOrders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {

    try {

      const res = await API.get("/orders/restaurant/");

      setOrders(res.data);

    } catch (error) {
      console.log(error);
    }

  };

  return (

    <div>

      <h2>Restaurant Orders</h2>

      {orders.length === 0 && <p>No orders yet</p>}

      {orders.map((order) => (

        <div
          key={order.id}
          style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px"
          }}
        >

          <h3>Order #{order.id}</h3>

          <p>Total: ₹{order.total_price}</p>

          <p>Status: {order.status}</p>

          <h4>Items:</h4>

          {order.items.map((item) => (

            <p key={item.id}>
              Food ID: {item.food_item} | Qty: {item.quantity}
            </p>

          ))}

        </div>

      ))}

    </div>

  );

}

export default RestaurantOrders;