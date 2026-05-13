import React, { useEffect, useState } from "react";
import API from "../api/axios";

function Cart() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
    calculateTotal(data);
  }, []);

  const calculateTotal = (items) => {
    let sum = 0;
    items.forEach((item) => {
      sum += Number(item.price) * (item.quantity || 1);
    });
    setTotal(sum);
  };

  const updateCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    calculateTotal(newCart);
  };

  const increaseQty = (index) => {
    const newCart = [...cart];
    newCart[index].quantity = (newCart[index].quantity || 1) + 1;
    updateCart(newCart);
  };

  const decreaseQty = (index) => {
    const newCart = [...cart];
    if ((newCart[index].quantity || 1) > 1) {
      newCart[index].quantity -= 1;
      updateCart(newCart);
    }
  };

  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    updateCart(newCart);
  };

  const placeOrder = async () => {
    try {
      const formattedCart = cart.map((item) => ({
        id: item.id,
        price: Number(item.price),
        quantity: item.quantity || 1,
      }));

      await API.post("/orders/create/", {
        cart: formattedCart,
      });

      alert("Order placed successfully 🎉");

      localStorage.removeItem("cart");
      setCart([]);
      setTotal(0);

    } catch (error) {
      console.log(error.response?.data);
      alert("Order failed ❌");
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6">

      <h2 className="text-3xl font-bold mb-6">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">

          {/* 🔥 LEFT: ITEMS */}
          <div className="md:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
              >
                <div>
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-gray-500">₹{item.price}</p>

                  {/* 🔥 QUANTITY */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => decreaseQty(index)}
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      -
                    </button>

                    <span>{item.quantity || 1}</span>

                    <button
                      onClick={() => increaseQty(index)}
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* 🔥 REMOVE */}
                <button
                  onClick={() => removeItem(index)}
                  className="text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* 🔥 RIGHT: SUMMARY */}
          <div className="bg-white p-6 rounded-xl shadow h-fit">

            <h3 className="text-xl font-semibold mb-4">
              Order Summary
            </h3>

            <div className="flex justify-between mb-2">
              <span>Total Items</span>
              <span>{cart.length}</span>
            </div>

            <div className="flex justify-between font-bold text-lg mb-4">
              <span>Total Price</span>
              <span>₹{total}</span>
            </div>

            <button
              onClick={placeOrder}
              className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition"
            >
              Place Order 🚀
            </button>

          </div>

        </div>
      )}
    </div>
  );
}

export default Cart;