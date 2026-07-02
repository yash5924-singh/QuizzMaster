import "./../styles/sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>Admin Panel</h2>

      <ul>
        <li>Dashboard</li>
        <li>Manage Users</li>
        <li>Manage Quizzes</li>
        <li>Add Questions</li>
        <li>Analytics</li>
      </ul>
    </aside>
  );
}

export default Sidebar;