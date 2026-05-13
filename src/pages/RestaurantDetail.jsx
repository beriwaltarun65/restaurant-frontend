import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

function RestaurantDetail() {

  const { id } = useParams();

  const [foods, setFoods] = useState([]);
  const [restaurant, setRestaurant] = useState(null);

  // ⭐ REVIEW STATES
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const currentUser = localStorage.getItem("username");

  useEffect(() => {
    fetchRestaurant();
    fetchFoods();
    fetchReviews();
  }, [id]);

  const fetchFoods = async () => {
    try {
      const res = await API.get(`menu/restaurant/${id}/`);
      setFoods(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchRestaurant = async () => {
    try {
      const res = await API.get(`restaurants/${id}/`);
      setRestaurant(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await API.get(`restaurants/${id}/reviews/`);
      setReviews(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // ⭐ SUBMIT REVIEW
  const submitReview = async () => {

    if (!rating) {
      alert("⭐ Please select rating");
      return;
    }

    try {
      await API.post(`restaurants/${id}/review/`, {
        rating,
        comment
      });

      alert("✅ Review added");

      setRating(0);
      setComment("");

      fetchReviews();
      fetchRestaurant();

    } catch (error) {

      if (error.response?.status === 400) {
        alert("❌ You already reviewed this restaurant");
      } else {
        alert("❌ Error submitting review");
      }

    }
  };

  const addToCart = (food) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find((item) => item.id === food.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...food, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("✅ Added to cart");
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6">

      {/* 🔥 RESTAURANT INFO */}
      {restaurant && (
        <div className="mb-6 bg-white p-4 rounded-xl shadow">
          <h2 className="text-2xl font-bold">{restaurant.name}</h2>
          <p className="text-gray-500">{restaurant.address}</p>
          <p className="text-yellow-500 mt-1">⭐ {restaurant.rating}</p>
        </div>
      )}

      {/* ⭐ ADD REVIEW */}
      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <h3 className="text-lg font-semibold mb-2">⭐ Add Review</h3>

        <div className="flex gap-2 mb-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => setRating(star)}
              className={`cursor-pointer text-2xl ${
                star <= rating ? "text-yellow-500" : "text-gray-300"
              }`}
            >
              ★
            </span>
          ))}
        </div>

        <textarea
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />

        <button
          onClick={submitReview}
          className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
        >
          Submit Review
        </button>
      </div>

      {/* 📋 REVIEWS */}
      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <h3 className="text-lg font-semibold mb-3">📋 Reviews</h3>

        {reviews.length === 0 ? (
          <p className="text-gray-500">No reviews yet</p>
        ) : (
          reviews.map((r) => (
            <div
              key={r.id}
              className={`border-b py-2 ${
                r.user === currentUser ? "bg-green-50 p-2 rounded" : ""
              }`}
            >
              <p className="font-semibold">
                {r.user} {r.user === currentUser && "(You)"}
              </p>

              <p className="text-yellow-500">
                {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
              </p>

              <p className="text-gray-600">{r.comment}</p>
            </div>
          ))
        )}
      </div>

      {/* 🍔 MENU */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800">
          🍔 Menu
        </h2>
      </div>

      {foods.length === 0 ? (
        <p className="text-gray-500">No food available</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {foods.map((food) => (
            <div key={food.id} className="bg-white rounded-2xl shadow-md p-4">

              <img
                src={food.image || "https://via.placeholder.com/400x200"}
                alt={food.name}
                className="h-40 w-full object-cover rounded mb-2"
              />

              <h3 className="font-semibold">{food.name}</h3>
              <p className="text-sm text-gray-500">{food.category}</p>
              <p className="text-green-600 font-bold">₹{food.price}</p>

              <button
                onClick={() => addToCart(food)}
                className="mt-3 bg-orange-500 text-white py-1 rounded w-full"
              >
                Add to Cart
              </button>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default RestaurantDetail;