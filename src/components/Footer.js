import React from "react";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>
            Quiz<span>Master</span>
          </h2>
          <p>
            Interactive MERN Stack Quiz Platform for students,
            developers and interview preparation.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li>Dashboard</li>
            <li>Quizzes</li>
            <li>Profile</li>
            <li>Results</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Technologies</h3>

          <ul>
            <li>React.js</li>
            <li>Node.js</li>
            <li>Express.js</li>
            <li>MongoDB</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 QuizMaster | Developed by Yash Singh
      </div>
    </footer>
  );
}

export default Footer;