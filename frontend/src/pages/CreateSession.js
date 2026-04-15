import { useState, useEffect } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function CreateSession() {
  const [data, setData] = useState({
    title: "",
    description: "",
    price: "",
  });

  const handleSubmit = async () => {
    try {
      await API.post("sessions/", data);
      alert("Created!");
      window.location.href = "/sessions";
    } catch {
      alert("Error creating session");
    }
  };

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "creator") {
      alert("Access denied");
      window.location.href = "/sessions";
    }
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="max-w-lg mx-auto bg-white p-6 mt-10 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-6">Create Session</h2>

        <input
          placeholder="Title"
          className="w-full border border-gray-300 p-2 rounded-lg mb-3"
          onChange={(e) =>
            setData({ ...data, title: e.target.value })
          }
        />

        <textarea
          placeholder="Description"
          className="w-full border border-gray-300 p-2 rounded-lg mb-3"
          onChange={(e) =>
            setData({ ...data, description: e.target.value })
          }
        />

        <input
          placeholder="Price"
          type="number"
          className="w-full border border-gray-300 p-2 rounded-lg mb-4"
          onChange={(e) =>
            setData({ ...data, price: e.target.value })
          }
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
        >
          Create Session
        </button>
      </div>
    </div>
  );
}

export default CreateSession;