import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    API.get("bookings/").then((res) => setBookings(res.data));
  }, []);

  return (
  <div className="bg-gray-100 min-h-screen">
    <Navbar />

    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">My Bookings</h2>

      {bookings.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <p>No bookings yet 🚀</p>
        </div>
      ) : (
        bookings.map((b) => (
          <div
            key={b.id}
            className="bg-white p-5 rounded-xl shadow mb-4"
          >
            <p className="font-semibold text-lg">
              {b.session_title}
            </p>
            <p className="text-gray-500 text-sm mt-1">
              {new Date(b.created_at).toLocaleString()}
            </p>
          </div>
        ))
      )}
    </div>
  </div>
);
}

export default Bookings;