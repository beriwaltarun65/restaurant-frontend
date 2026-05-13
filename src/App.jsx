import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import RestaurantDetail from "./pages/RestaurantDetail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RestaurantDashboard from "./pages/RestaurantDashboard";
import CreateRestaurant from "./pages/CreateRestaurant";
import AddMenu from "./pages/AddMenu";
import MyOrders from "./pages/MyOrders";
import RestaurantOrders from "./pages/RestaurantOrders";
import OwnerOrders from "./pages/OwnerOrders";

// 🔥 NEW PAGE IMPORT
import SearchResults from "./pages/SearchResults";

function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/restaurants" element={<Restaurants />} />

        <Route path="/restaurant/:id" element={<RestaurantDetail />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/restaurant-dashboard" element={<RestaurantDashboard />} />

        <Route path="/create-restaurant" element={<CreateRestaurant />} />

        <Route path="/add-menu/:id" element={<AddMenu />} />

        <Route path="/my-orders" element={<MyOrders />} />

        <Route path="/restaurant-orders" element={<RestaurantOrders />} />

        <Route path="/owner/orders" element={<OwnerOrders />} />

        {/* 🔥 NEW SEARCH ROUTE */}
        <Route path="/search" element={<SearchResults />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;