import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function UserDashboard() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    API.get("bookings/").then((res) => setBookings(res.data));
  }, []);

  return (
    <div>
      <Navbar />

      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">My Bookings</h2>

        {bookings.length === 0 ? (
          <p>No bookings yet 🚀</p>
        ) : (
          bookings.map((b) => (
            <div key={b.id} className="bg-white p-4 rounded shadow mb-3">
              <p><strong>Session:</strong> {b.session_title}</p>
              <p>{new Date(b.created_at).toLocaleString()}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default UserDashboard;