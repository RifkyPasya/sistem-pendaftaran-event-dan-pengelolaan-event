
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import logoEvoria from "../assets/evoria-ikon-mirip-b.svg";
import NotificationModal from "./NotificationModal";
import "../styles/dashboard-peserta.css";

function SidebarPeserta() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const isExploreActive =
    location.pathname === "/explore-events" ||
    location.pathname.startsWith("/detail-event-peserta/") ||
    location.pathname.startsWith("/register-event-peserta/");

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    localStorage.removeItem("user");
    setShowLogoutModal(false);
    navigate("/");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <img src={logoEvoria} alt="Logo Evoria" />
        <span>Evoria</span>
      </div>

      <nav className="sidebar-menu">
        <NavLink
          to="/dashboard-peserta"
          className={({ isActive }) =>
            isActive ? "menu-item active" : "menu-item"
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/explore-events"
          end={false}
          className={() =>
            isExploreActive ? "menu-item active" : "menu-item"
          }
        >
          Explore Events
        </NavLink>

        <NavLink
          to="/my-events"
          className={({ isActive }) =>
            isActive ? "menu-item active" : "menu-item"
          }
        >
          My Events
        </NavLink>
      </nav>

      <div className="sidebar-profile">
        <div className="profile-info">
          <div className="profile-name">
            {user.nama || "Participant Name"}
          </div>
          <div className="profile-role">
            {user.role || "Peserta"}
          </div>
        </div>
      </div>

      <button
        type="button"
        className="sidebar-logout"
        onClick={handleLogout}
      >
        Logout
      </button>

      <NotificationModal
        isOpen={showLogoutModal}
        type="confirm"
        title="Konfirmasi Logout"
        message="Apakah kamu yakin ingin keluar dari akun Evoria?"
        confirmText="Ya, Logout"
        cancelText="Batal"
        onConfirm={confirmLogout}
        onClose={() => setShowLogoutModal(false)}
      />
    </aside>
  );
}

export default SidebarPeserta;
