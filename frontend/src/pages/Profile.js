import { useState } from "react";
import Navbar from "../components/Navbar";

function Profile() {
  const email = localStorage.getItem("email");
  const role = localStorage.getItem("role");

  const [name, setName] = useState("");

  const handleSave = () => {
    localStorage.setItem("name", name);
    alert("Profile updated!");
  };

  return (
  <div className="bg-gray-100 min-h-screen">
    <Navbar />

    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>

      <div className="mb-3">
        <p className="text-gray-500 text-sm">Email</p>
        <p className="font-medium">{email}</p>
      </div>

      <div className="mb-4">
        <p className="text-gray-500 text-sm">Role</p>
        <p className="font-medium capitalize">{role}</p>
      </div>

      <input
        placeholder="Update name"
        className="w-full border border-gray-300 p-2 rounded-lg mb-3"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button
        onClick={handleSave}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
      >
        Save Changes
      </button>
    </div>
  </div>
);
}

export default Profile;