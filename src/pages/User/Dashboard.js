import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "../../styles/dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [quizzes, setQuizzes] = useState([]);
  const [results, setResults] = useState([]);
  const [averageScore, setAverageScore] = useState(0);

  // NEW STATES
  const [bestScore, setBestScore] = useState(0);
  const [completionRate, setCompletionRate] = useState(0);

  // By default sirf 8 quizzes show karne ke liye
  const [showAllQuizzes, setShowAllQuizzes] = useState(false);

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get("https://quizzmaster-backend-xf7q.onrender.com/api/quizzes", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setQuizzes(response.data.quizzes);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchResults = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "https://quizzmaster-backend-xf7q.onrender.com/api/results/my-results",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setResults(response.data.results);

        // Average Score
        if (response.data.results.length > 0) {
          const totalPercentage = response.data.results.reduce(
            (acc, result) => {
              return acc + (result.score / result.totalQuestions) * 100;
            },
            0,
          );

          setAverageScore(
            (totalPercentage / response.data.results.length).toFixed(1),
          );

          // NEW : Best Score
          const best = Math.max(
            ...response.data.results.map(
              (r) => (r.score / r.totalQuestions) * 100,
            ),
          );

          setBestScore(best.toFixed(0));
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchQuizzes();
    fetchResults();
  }, []);

  // Completion Rate
  useEffect(() => {
    if (quizzes.length > 0) {
      setCompletionRate(Math.round((results.length / quizzes.length) * 100));
    }
  }, [quizzes, results]);

  const displayedQuizzes = showAllQuizzes ? quizzes : quizzes.slice(0, 8);

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <h1>Welcome, {user?.fullName} 👋</h1>
        <p>Ready to test your knowledge today?</p>
      </div>

      {/* NEW BANNER */}
      <div className="motivation-banner">
        🚀 Keep practicing and improve your ranking every day!
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h2>{quizzes.length}</h2>
          <p>Total Quizzes</p>
        </div>

        <div className="stat-card">
          <h2>{results.length}</h2>
          <p>Attempted</p>
        </div>

        <div className="stat-card">
          <h2>{averageScore}%</h2>
          <p>Average Score</p>
        </div>

        <div className="stat-card">
          <h2>{bestScore}%</h2>
          <p>Best Score</p>
        </div>

        <div className="stat-card">
          <h2>{completionRate}%</h2>
          <p>Completion Rate</p>
        </div>

        <div className="stat-card">
          <h2>Coming Soon</h2>
          <p>Your Rank</p>
        </div>
      </div>

      {/* NEW PERFORMANCE BAR */}
      <div className="performance-box">
        <h3>Your Performance</h3>

        <div className="progress">
          <div className="progress-fill" style={{ width: `${averageScore}%` }}>
            {averageScore}%
          </div>
        </div>
      </div>

      <div className="quiz-section">
        <h2>Available Quizzes</h2>

        <div className="quiz-grid">
          {displayedQuizzes.map((quiz) => (
            <div className="quiz-card" key={quiz._id}>
              <h3>{quiz.title}</h3>

              <p>{quiz.questions.length} Questions</p>

              <p>Duration: {quiz.duration} Minutes</p>

              <button onClick={() => navigate(`/attempt/${quiz._id}`)}>
                Start Quiz
              </button>
            </div>
          ))}
        </div>

        {/* See More Button */}
        {quizzes.length > 8 && !showAllQuizzes && (
          <div className="see-more-container">
            <button
              className="see-more-btn"
              onClick={() => setShowAllQuizzes(true)}
            >
              See More Quizzes →
            </button>
          </div>
        )}
      </div>

      {/* NEW RECENT ACTIVITY */}
      <div className="recent-section">
        <h2>Recent Activity</h2>

        {results.length === 0 ? (
          <div className="activity-card">
            <p>No quizzes attempted yet.</p>
          </div>
        ) : (
          results.slice(0, 5).map((result) => (
            <div className="activity-card" key={result._id}>
              <h4>{result.quiz?.title}</h4>

              <p>
                Score : {result.score}/{result.totalQuestions}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
