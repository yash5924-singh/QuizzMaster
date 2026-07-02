import { useEffect, useState } from "react";
import axios from "axios";

import "../../styles/profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const token = localStorage.getItem("token");

        // Profile API
        const profileResponse = await axios.get(
          "https://quizzmaster-backend-xf7q.onrender.com/api/users/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(profileResponse.data.user);

        // Result API
        const resultResponse = await axios.get(
          "https://quizzmaster-backend-xf7q.onrender.com/api/results/my-results",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setResults(resultResponse.data.results);
      } catch (error) {
        console.log(error);
        alert("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  if (loading) {
    return <h2>Loading Profile...</h2>;
  }

  return (
    <div className="profile-container">
      <h1 className="profile-title">My Profile</h1>

      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {user?.fullName?.charAt(0)}
          </div>

          <div>
            <h2>{user?.fullName}</h2>
            <p>{user?.email}</p>
          </div>
        </div>

        <div className="profile-info">
          <p>
            <strong>Role:</strong> {user?.role}
          </p>

          <p>
            <strong>Joined:</strong>{" "}
            {new Date(user?.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="result-section">
        <h2>Quiz History</h2>

        {results.length === 0 ? (
          <p>No quiz attempted yet.</p>
        ) : (
          results.map((result) => (
            <div
              key={result._id}
              className="result-card"
            >
              <h3>{result.quiz?.title}</h3>

              <p>
                Score: {result.score}/
                {result.totalQuestions}
              </p>

              <p>
                Date:{" "}
                {new Date(
                  result.createdAt
                ).toLocaleDateString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Profile;