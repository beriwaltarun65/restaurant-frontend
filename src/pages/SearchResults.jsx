import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import API from "../api/axios";

function SearchResults() {

  const location = useLocation();

  const [restaurants, setRestaurants] = useState([]);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get("search");

    if (query) {
      fetchResults(query);
    }
  }, [location.search]);

  const fetchResults = async (query) => {
    try {
      setLoading(true);

      const [res1, res2] = await Promise.all([
        API.get(`restaurants/?search=${query}`),
        API.get(`menu/?search=${query}`)
      ]);

      setRestaurants(res1.data);
      setFoods(res2.data);

    } catch (error) {
      console.log("Search error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6">

      <h2 className="text-2xl font-bold mb-6">
        🔍 Search Results
      </h2>

      {loading && <p>Loading...</p>}

      {/* 🍔 RESTAURANTS */}
      <div className="mb-10">
        <h3 className="text-xl font-semibold mb-3">Restaurants</h3>

        {restaurants.length === 0 ? (
          <p className="text-gray-500">No restaurants found</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {restaurants.map((r) => (
              <Link key={r.id} to={`/restaurant/${r.id}`} className="group">
                <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition">

                  <img
                    src={r.image || "https://via.placeholder.com/200"}
                    alt={r.name}
                    className="h-32 w-full object-cover group-hover:scale-105 transition"
                  />

                  <div className="p-3">
                    <h4 className="font-semibold">{r.name}</h4>

                    {/* ⭐ STAR UI */}
                    <p className="text-yellow-500 text-sm">
                      {"★".repeat(Math.round(r.rating))}{"☆".repeat(5 - Math.round(r.rating))}
                    </p>

                  </div>

                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* 🍕 FOODS */}
      <div>
        <h3 className="text-xl font-semibold mb-3">Foods</h3>

        {foods.length === 0 ? (
          <p className="text-gray-500">No foods found</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {foods.map((f) => (
              <div key={f.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition">

                <img
                  src={f.image || "https://via.placeholder.com/200"}
                  alt={f.name}
                  className="h-32 w-full object-cover"
                />

                <div className="p-3">
                  <h4 className="font-semibold">{f.name}</h4>
                  <p className="text-green-600 font-semibold">₹{f.price}</p>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default SearchResults;