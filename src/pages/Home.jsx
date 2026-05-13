import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/restaurants/");
      const data = await res.json();
      setRestaurants(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log(err);
      setRestaurants([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* 🔥 HERO SECTION */}
      <div className="bg-orange-500 text-white py-16 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Delicious Food, Delivered Fast 🍔
        </h1>
        <p className="text-lg mb-6">
          Order from your favorite restaurants anytime
        </p>

        <button
          onClick={() => navigate("/restaurants")}
          className="bg-white text-orange-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Explore Restaurants 🚀
        </button>
      </div>

      {/* 🔥 SECTION TITLE */}
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          Popular Restaurants 🔥
        </h2>

        {loading && <p className="text-gray-500">Loading...</p>}

        {!loading && restaurants.length === 0 && (
          <p className="text-gray-500">No restaurants found 😔</p>
        )}

        {/* 🔥 GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {restaurants.slice(0, 8).map((res) => (
            <div
              key={res.id}
              onClick={() => navigate(`/restaurant/${res.id}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 cursor-pointer group"
            >

              {/* IMAGE */}
              <div className="h-44 overflow-hidden">
                <img
                  src={res.image || "https://via.placeholder.com/400x200"}
                  alt={res.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              </div>

              {/* CONTENT */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {res.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {res.address}
                </p>
              </div>

            </div>
          ))}

        </div>

        {/* 🔥 VIEW ALL BUTTON */}
        <div className="text-center mt-8">
          <button
            onClick={() => navigate("/restaurants")}
            className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition"
          >
            View All Restaurants →
          </button>
        </div>

      </div>

    </div>
  );
}

export default Home;