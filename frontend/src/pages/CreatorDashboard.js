import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function CreatorDashboard() {
  const [sessions, setSessions] = useState([]);
  const email = localStorage.getItem("email");

const mySessions = sessions.filter(
  (s) => s.creator === email
);

  useEffect(() => {
    API.get("sessions/").then((res) => setSessions(res.data));
  }, []);

  return (
    <div>
      <Navbar />

      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">My Created Sessions</h2>

        {sessions.map((s) => (
          <div key={s.id} className="bg-white p-4 rounded shadow mb-3">
            <p className="font-bold">{s.title}</p>
            <p>{s.description}</p>
            <p>₹{s.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreatorDashboard;