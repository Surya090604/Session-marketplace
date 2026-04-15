import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function SessionDetail() {
  const { id } = useParams();
  const [session, setSession] = useState(null);
  const role = localStorage.getItem("role");

  useEffect(() => {
    API.get(`sessions/${id}/`).then((res) => setSession(res.data));
  }, [id]);

  const bookSession = async () => {
    try {
      await API.post("bookings/", { session: id });
      alert("Booked!");
    } catch {
      alert("Error booking");
    }
  };

  if (!session) return <p className="p-6">Loading...</p>;

  return (
  <div className="bg-gray-100 min-h-screen">
    <Navbar />

    <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded-2xl shadow">
      <h2 className="text-2xl font-bold">{session.title}</h2>

      <p className="text-gray-600 mt-3">
        {session.description}
      </p>

      <div className="flex justify-between items-center mt-5">
        <p className="text-lg font-semibold">₹{session.price}</p>

        {role === "user" && (
          <button
            onClick={bookSession}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
          >
            Book Now
          </button>
        )}
      </div>

      <p className="text-sm text-gray-400 mt-4">
        Created by {session.creator}
      </p>
    </div>
  </div>
);
}

export default SessionDetail;