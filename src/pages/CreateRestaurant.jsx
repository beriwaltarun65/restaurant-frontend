import React, { useState } from "react";
import API from "../api/axios";

function CreateRestaurant() {

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("address", address);

      if (image) {
        formData.append("image", image); // 👈 only if selected
      }

      const res = await API.post("restaurants/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log(res.data);
      alert("✅ Restaurant created successfully");

      // reset form
      setName("");
      setAddress("");
      setImage(null);

    } catch (error) {
      console.error(error);
      alert("❌ Error creating restaurant");
    }
  };

  return (
    <div>

      <h2>Create Restaurant</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Restaurant Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <br /><br />

        <button type="submit">
          Create
        </button>

      </form>

    </div>
  );
}

export default CreateRestaurant;