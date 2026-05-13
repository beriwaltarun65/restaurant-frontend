import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

function Navbar() {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");
  const token = localStorage.getItem("access");

  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // 🔍 LIVE SEARCH
  useEffect(() => {
    const fetchResults = async () => {
      if (!search.trim()) {
        setResults([]);
        return;
      }

      try {
        const [res1, res2] = await Promise.all([
          API.get(`restaurants/?search=${search}`),
          API.get(`menu/?search=${search}`)
        ]);

        // merge results
        const combined = [
          ...res1.data.map(r => ({ ...r, type: "restaurant" })),
          ...res2.data.map(f => ({ ...f, type: "food" }))
        ];

        setResults(combined.slice(0, 6)); // limit results
        setShowDropdown(true);

      } catch (error) {
        console.log(error);
      }
    };

    const delay = setTimeout(fetchResults, 300); // debounce

    return () => clearTimeout(delay);
  }, [search]);

  // 🔍 SUBMIT SEARCH
  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    navigate(`/search?search=${search}`);
    setShowDropdown(false);
  };

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center relative">

      {/* LEFT */}
      <div className="flex items-center gap-6">

        <Link to="/" className="text-2xl font-bold text-orange-500">
          🍔 FoodApp
        </Link>

        <Link to="/">Home</Link>

        {role !== "restaurant" && role !== "owner" && (
          <>
            <Link to="/restaurants">Restaurants</Link>
            <Link to="/cart">Cart 🛒</Link>
            {token && <Link to="/my-orders">My Orders</Link>}
          </>
        )}

        {(role === "restaurant" || role === "owner") && (
          <Link to="/restaurant-dashboard">Dashboard</Link>
        )}
      </div>

      {/* SEARCH */}
      <div className="relative">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search food or restaurant..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setShowDropdown(true)}
            className="w-72 p-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </form>

        {/* 🔥 DROPDOWN */}
        {showDropdown && results.length > 0 && (
          <div className="absolute bg-white w-full mt-2 shadow-lg rounded-lg z-50 max-h-80 overflow-y-auto">

            {results.map((item) => (
              <div
                key={`${item.type}-${item.id}`}
                onClick={() => {
                  setShowDropdown(false);
                  setSearch("");

                  if (item.type === "restaurant") {
                    navigate(`/restaurant/${item.id}`);
                  } else {
                    navigate(`/restaurant/${item.restaurant}`);
                  }
                }}
                className="p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-3"
              >
                <img
                  src={item.image || "https://via.placeholder.com/50"}
                  className="w-10 h-10 object-cover rounded"
                  alt=""
                />

                <div>
                  <p className="text-sm font-semibold">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {item.type === "restaurant" ? "Restaurant" : "Food"}
                  </p>
                </div>
              </div>
            ))}

          </div>
        )}
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">

        {!token ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="bg-orange-500 text-white px-4 py-1 rounded">
              Register
            </Link>
          </>
        ) : (
          <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-1 rounded">
            Logout
          </button>
        )}

      </div>
    </nav>
  );
}

export default Navbar;