import { Link } from "react-router-dom";

function Navbar() {
  const role = localStorage.getItem("role");
  

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between">
      <h1 className="font-bold">Marketplace</h1>

      <div className="flex gap-6">
        <Link to="/sessions">Sessions</Link>

        {/* 🔥 ONLY CREATOR CAN SEE */}
        {role === "creator" && <Link to="/create">Create</Link>}

        <Link to="/bookings">Bookings</Link>
        <Link to="/profile">Profile</Link>
        {role === "user" && <Link to="/dashboard/user">Dashboard</Link>}
{role === "creator" && <Link to="/dashboard/creator">Dashboard</Link>}
      </div>
    </nav>
  );
}

export default Navbar;