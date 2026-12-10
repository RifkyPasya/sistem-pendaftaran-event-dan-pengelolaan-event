
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import logoEvoria from "../assets/evoria-ikon-mirip-b.svg";
import NotificationModal from "./NotificationModal";
import "../styles/dashboard-admin.css";

function SidebarAdmin() {
  const navigate = useNavigate();
  const location = useLocation();

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const isManageEventsActive =
    location.pathname === "/manage-events" ||
    location.pathname.startsWith("/detail-event-admin/") ||
    location.pathname.startsWith("/edit-event/");

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    localStorage.removeItem("user");
    setShowLogoutModal(false);
    navigate("/");
  };

  return (
    <aside className="sidebar-admin">
      <div className="admin-brand">
        <img src={logoEvoria} alt="Logo Evoria" />
        <h2>Evoria</h2>
      </div>

      <nav className="admin-menu">
        <NavLink
          to="/dashboard-admin"
          className={({ isActive }) =>
            isActive ? "admin-menu-item active" : "admin-menu-item"
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/manage-events"
          className={() =>
            isManageEventsActive
              ? "admin-menu-item active"
              : "admin-menu-item"
          }
        >
          Manage Events
        </NavLink>

        <NavLink
          to="/create-event"
          className={({ isActive }) =>
            isActive ? "admin-menu-item active" : "admin-menu-item"
          }
        >
          Create Event
        </NavLink>

        <NavLink
          to="/participant-data"
          className={({ isActive }) =>
            isActive ? "admin-menu-item active" : "admin-menu-item"
          }
        >
          Participant Data
        </NavLink>
      </nav>

      <div className="admin-profile">
        <div className="admin-profile-info">
          <h4>{user.nama || "Admin Name"}</h4>
          <p>{user.role || "Admin"}</p>
        </div>
      </div>

      <button
        type="button"
        className="admin-logout"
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

export default SidebarAdmin;
