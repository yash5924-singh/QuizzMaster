import "../../styles/dashboard.css";

function AdminDashboard() {
  return (
    <div className="dashboard">

      <div className="welcome-section">
        <h1>Admin Dashboard ⚙️</h1>

        <p>
          Manage users, quizzes and monitor platform activity.
        </p>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <h2>150</h2>
          <p>Total Users</p>
        </div>

        <div className="stat-card">
          <h2>25</h2>
          <p>Total Quizzes</p>
        </div>

        <div className="stat-card">
          <h2>480</h2>
          <p>Quiz Attempts</p>
        </div>

        <div className="stat-card">
          <h2>92%</h2>
          <p>Completion Rate</p>
        </div>

      </div>

      <div className="quiz-section">

        <h2>Quick Actions</h2>

        <div className="quiz-grid">

          <div className="quiz-card">
            <h3>Create Quiz</h3>

            <p>Add a new quiz to the system.</p>

            <button>Create</button>
          </div>

          <div className="quiz-card">
            <h3>Manage Users</h3>

            <p>View and control registered users.</p>

            <button>Manage</button>
          </div>

          <div className="quiz-card">
            <h3>Analytics</h3>

            <p>Track quiz performance and reports.</p>

            <button>View</button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;