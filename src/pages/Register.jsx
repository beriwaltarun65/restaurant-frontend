import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Register() {

  const [username,setUsername] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [role,setRole] = useState("customer");

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {

    e.preventDefault();

    // 🔥 simple validation
    if (!username || !email || !password) {
      alert("All fields are required");
      return;
    }

    try {

      setLoading(true);

      await API.post("users/register/",{
        username,
        email,
        password,
        role
      });

      alert("Account created successfully 🎉");

      navigate("/login");

    } catch (error) {

      console.log(error);
      alert("Something went wrong");

    } finally {
      setLoading(false);
    }

  };

  return(

    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "#f5f5f5"
    }}>

      <div style={{
        background: "#fff",
        padding: "30px",
        borderRadius: "15px",
        width: "300px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
      }}>

        <h2 style={{ textAlign: "center" }}>📝 Register</h2>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            style={{ width: "100%", padding: "8px", margin: "10px 0" }}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            style={{ width: "100%", padding: "8px", margin: "10px 0" }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            style={{ width: "100%", padding: "8px", margin: "10px 0" }}
          />

          <label>Role</label>

          <select
            value={role}
            onChange={(e)=>setRole(e.target.value)}
            style={{ width: "100%", padding: "8px", margin: "10px 0" }}
          >

            <option value="customer">Customer</option>
            <option value="restaurant">Restaurant Owner</option>

          </select>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "10px",
              background: "black",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            {loading ? "Creating..." : "Register"}
          </button>

        </form>

      </div>

    </div>

  );

}

export default Register;