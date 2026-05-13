import React, { useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

function AddMenu() {

  const { id } = useParams();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔥 basic validation
    if (!name || !price) {
      alert("Name and price are required ❌");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("name", name);
      formData.append("price", price);
      formData.append("restaurant", id);

      if (image) {
        formData.append("image", image);
      }

      await API.post("/menu/create/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("✅ Food added successfully");

      // reset
      setName("");
      setPrice("");
      setImage(null);

    } catch (err) {
      console.log(err.response?.data || err);
      alert("❌ Error adding food");
    } finally {
      setLoading(false);
    }
  };

  return (

    <div style={{ padding: "20px" }}>

      <h2>🍔 Add Menu Item</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Food Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Food"}
        </button>

      </form>

    </div>
  );
}

export default AddMenu;