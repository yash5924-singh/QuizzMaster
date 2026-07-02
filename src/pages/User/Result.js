import { useLocation, useNavigate } from "react-router-dom";

import "../../styles/result.css";

function Result() {
  const location = useLocation();

  const navigate = useNavigate();

  const score = location.state?.score || 0;

  const total = location.state?.total || 0;

  const percentage =
    total > 0
      ? ((score / total) * 100).toFixed(2)
      : 0;

  return (
    <div className="result-container">
      <div className="result-card">

        <h1>🎉 Quiz Completed</h1>

        <h2>
          Your Score: {score} / {total}
        </h2>

        <h3>
          Percentage: {percentage}%
        </h3>

        <button
          onClick={() =>
            navigate("/dashboard")
          }
        >
          Back to Dashboard
        </button>

      </div>
    </div>
  );
}

export default Result;