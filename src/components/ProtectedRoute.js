import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  // localStorage se token lena
  const token = localStorage.getItem("token");

  // Agar token hai to page open karo
  // Nahi hai to login page par bhejo
  return token ? children : <Navigate to="/" />;
}

export default ProtectedRoute;