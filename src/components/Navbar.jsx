import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center px-6 py-4 text-white bg-gray-600">
      <div className="flex gap-4">
        <Link to="/" className="hover:text-blue-300">
          Home
        </Link>
        <Link to="/dashboard" className="hover:text-blue-300">
          Dashboard
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <span>{user.name}</span>
        <button
          onClick={handleLogout}
          className="bg-red-600 rounded px-3 py-1 hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
