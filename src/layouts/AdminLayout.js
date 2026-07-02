import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import "../styles/layout.css";

function AdminLayout({ children }) {
  return (
    <>
      <Navbar />

      <div className="admin-container">
        <Sidebar />

        <main className="admin-content">
          {children}
        </main>
      </div>
    </>
  );
}

export default AdminLayout;