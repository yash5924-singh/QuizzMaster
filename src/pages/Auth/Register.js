import { useState } from "react";

// Page navigation ke liye
import { Link, useNavigate } from "react-router-dom";

// API call ke liye
import axios from "axios";

import { FaEye, FaEyeSlash } from "react-icons/fa";

import "../../styles/auth.css";

function Register() {
  // Login page redirect ke liye
  const navigate = useNavigate();

  // Form data store karne ke liye
  const [fullName, setFullName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  // NEW: Email validation state
  const [emailError, setEmailError] = useState("");

  //password show/hide ke liye
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

  // Register submit function
  const handleRegister = async (e) => {
    e.preventDefault();

    // NEW: Stop submit if email invalid
    validateEmail();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return;
    }

    // Password match check
    if (password !== confirmPassword) {
      alert("Passwords do not match");

      return;
    }

    try {
      // Register API call
      const response = await axios.post(
        "https://quizzmaster-backend-xf7q.onrender.com/api/users/register",
        {
          fullName,
          email,
          password,
        },
      );

      alert(response.data.message);

      // Successful register ke baad login page
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">
          Quiz<span>Master</span>
        </h1>

        <p className="auth-subtitle">Create your account to start learning.</p>

        <form className="auth-form" onSubmit={handleRegister}>
          <div className="input-group">
            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Email</label>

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

          <div className="input-group">
            <label>Confirm Password</label>

            <div className="password-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="password-input"
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button type="submit" className="auth-btn">
            Register
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?
          <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
