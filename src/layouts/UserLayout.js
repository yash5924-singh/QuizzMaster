import Navbar from "../components/Navbar";
// import UserSidebar from "../components/UserSidebar";
import Footer from "../components/Footer";

function UserLayout({ children }) {
  return (
    <>
      <Navbar />

      <div className="admin-container">
        {/* <UserSidebar /> */}

        <div className="admin-content">
          {children}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default UserLayout;