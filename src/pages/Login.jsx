import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      const res = await API.post("users/login/", {
        username,
        password,
      });

      console.log("LOGIN RESPONSE:", res.data); // 👀 DEBUG

      // 🔥 SAFE TOKEN HANDLING (handles all backend formats)
      const access =
        res.data.access ||
        res.data.token ||
        res.data.access_token;

      const refresh =
        res.data.refresh ||
        res.data.refresh_token ||
        "";

      // ❌ agar token hi nahi mila to error dikha
      if (!access) {
        alert("Login failed: No token received ❌");
        return;
      }

      // ✅ SAVE IN LOCAL STORAGE
      localStorage.setItem("access", access);
      localStorage.setItem("refresh", refresh);
      localStorage.setItem("role", res.data.role);

      alert("Login Successful 🎉");

      // 🔥 REDIRECT
      if (res.data.role === "owner" || res.data.role === "restaurant") {
        navigate("/restaurant-dashboard");
      } else {
        navigate("/");
      }

    } catch (error) {
      console.log("LOGIN ERROR:", error);
      alert("Login Failed ❌");
    }

  };

  return (
    <div style={{ padding: "20px" }}>

      <h2>Login</h2>

      <form onSubmit={handleLogin}>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">Login</button>

      </form>

    </div>
  );
}

export default Login;