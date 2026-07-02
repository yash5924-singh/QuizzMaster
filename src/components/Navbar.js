import { useNavigate } from "react-router-dom";
import "../styles/narbar.css";

function Navbar() {
  const navigate = useNavigate();
  // Logout Function
  const handleLogout = () => {
    // JWT Token delete
    localStorage.removeItem("token");

    // User data delete
    localStorage.removeItem("user");

    alert("Logout Successful");

    // Login page par bhejna
    navigate("/");
  };
  return (
    <nav className="navbar">
      <div className="logo">
        Quiz<span>Master</span>
      </div>

      <ul className="nav-links">
        <li onClick={() => navigate("/dashboard")}>Dashboard</li>
        <li onClick={() => navigate("/quizzes")}>Quizzes</li>
        <li onClick={() => navigate("/profile")}>Profile</li>
        <li onClick={handleLogout}>Logout</li>
      </ul>
    </nav>
  );
}

export default Navbar;
