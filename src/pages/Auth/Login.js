import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

// Page redirect ke liye
import { Link, useNavigate } from "react-router-dom";

// API call ke liye
import axios from "axios";

import "../../styles/auth.css";

function Login() {
  // Dashboard redirect ke liye
  const navigate = useNavigate();

  // Email store karne ke liye
  const [email, setEmail] = useState("");

  // Password store karne ke liye
  const [password, setPassword] = useState("");

  // NEW: Email validation error state
  const [emailError, setEmailError] = useState("");

  //password show/hide ke liye
  const [showPassword, setShowPassword] = useState(false);

  // NEW: Email validation function
  const validateEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.trim() === "") {
      setEmailError("Email is required");
    } else if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address");
    } else {
      setEmailError("");
    }
  };

  // Login submit function
  const handleLogin = async (e) => {
    e.preventDefault();

    // NEW: Stop submit if email invalid
    validateEmail();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return;
    }

    try {
      // Backend Login API call
      const response = await axios.post(
        "https://quizzmaster-backend-xf7q.onrender.com/api/users/login",
        {
          email,
          password,
        },
      );

      // Token localStorage me save karna
      localStorage.setItem("token", response.data.token);

      // User data save karna
      localStorage.setItem("user", JSON.stringify(response.data.user));

      alert("Login Successful");

      // Dashboard open karna
      navigate("/dashboard");
    } catch (error) {
      console.log(error);

      setEmail("");
      setPassword("");

      alert("Invalid");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">
          Quiz<span>Master</span>
        </h1>

        <p className="auth-subtitle">Welcome back! Login to continue.</p>

        <form className="auth-form" onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email</label>

            {/* <input
              type="email"
              name="email_fake"
              autoComplete="off"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            /> */}
            <input
              type="email"
              name="email_fake"
              autoComplete="off"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);

                // NEW: error remove if email becomes valid
                if (emailError) {
                  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                  if (emailRegex.test(e.target.value)) {
                    setEmailError("");
                  }
                }
              }}
              onBlur={validateEmail}
            />

            {/* NEW: Email error */}
            {emailError && <span className="input-error">{emailError}</span>}
          </div>

          <div className="input-group">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password_fake"
                autoComplete="new-password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="password-input"
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>
          {/* <div className="input-group">
            <label>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="password-input"
            />

            <button
              type="button"
              className="eye-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div> */}

          <button type="submit" className="auth-btn">
            Login
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?
          <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
