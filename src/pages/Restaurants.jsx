import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function Restaurants() {

  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const res = await API.get("restaurants/");
      setRestaurants(res.data);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6">

      {/* 🔥 HEADER */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800">
          🍔 Restaurants
        </h2>
        <p className="text-gray-500">
          Explore all restaurants
        </p>
      </div>

      {/* 🔥 GRID */}
      {restaurants.length === 0 ? (
        <p className="text-gray-500">No restaurants found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {restaurants.map((r) => (
            <Link key={r.id} to={`/restaurant/${r.id}`} className="group">
              <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">

                {/* IMAGE */}
                <div className="h-44 overflow-hidden">
                  <img
                    src={r.image || "https://via.placeholder.com/400x200?text=No+Image"}
                    alt={r.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {r.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {r.address}
                  </p>

                  <p className="text-sm text-yellow-500 mt-1">
                    ⭐ {r.rating}
                  </p>

                  <div className="mt-3">
                    <span className="text-orange-500 font-medium group-hover:underline">
                      View Menu →
                    </span>
                  </div>
                </div>

              </div>
            </Link>
          ))}

        </div>
      )}
    </div>
  );
}

export default Restaurants;