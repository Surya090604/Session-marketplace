import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Sessions() {
  const [sessions, setSessions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("sessions/").then((res) => setSessions(res.data));
  }, []);
  

  const bookSession = async (id) => {
    try {
      await API.post("bookings/", { session: id });
      alert("Booked!");
      
    } catch {
      alert("Already booked or error");
    }
    
  };
  const role = localStorage.getItem("role");
  

 return (
  <div className="bg-gray-100 min-h-screen">
    <Navbar />

    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-2">Explore Sessions</h2>
      <p className="text-gray-500 mb-6">
        Discover and book sessions created by experts
      </p>

      {sessions.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <p className="text-gray-600">No sessions available 🚀</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sessions.map((s) => (
            <div
              key={s.id}
              className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition duration-300"
            >
              <h3
                className="text-lg font-semibold cursor-pointer hover:text-blue-600"
                onClick={() => navigate(`/sessions/${s.id}`)}
              >
                {s.title}
              </h3>

              <p className="text-gray-600 mt-2 text-sm">
                {s.description}
              </p>

              <div className="flex justify-between items-center mt-4">
                <p className="font-bold text-lg text-gray-800">
                  ₹{s.price}
                </p>

                {role === "user" && (
                  <button
                    onClick={() => bookSession(s.id)}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    Book
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);
}

export default Sessions;