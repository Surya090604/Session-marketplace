import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Sessions from "./pages/Sessions";
import CreateSession from "./pages/CreateSession";
import Bookings from "./pages/Bookings";
import Profile from "./pages/Profile";
import SessionDetail from "./pages/SessionDetail";
import UserDashboard from "./pages/UserDashboard";
import CreatorDashboard from "./pages/CreatorDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/sessions" element={<Sessions />} />
        <Route path="/create" element={<CreateSession />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/sessions/:id" element={<SessionDetail />} />
        <Route path="/dashboard/user" element={<UserDashboard />} />
<Route path="/dashboard/creator" element={<CreatorDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;