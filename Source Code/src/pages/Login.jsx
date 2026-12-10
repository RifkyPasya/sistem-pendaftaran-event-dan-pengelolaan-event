
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import NotificationModal from "../components/NotificationModal";
import "../styles/auth.css";
import eyeIcon from "../assets/eye.svg";
import logoEvoria from "../assets/evoria-ikon-mirip-b.svg";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [notification, setNotification] = useState({
    isOpen: false,
    type: "info",
    title: "",
    message: "",
  });

  const [redirectPath, setRedirectPath] = useState("");

  const navigate = useNavigate();

  const closeNotification = () => {
    setNotification((prev) => ({
      ...prev,
      isOpen: false,
    }));

    if (redirectPath) {
      navigate(redirectPath);
      setRedirectPath("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);

    try {
      const response = await fetch(
        "http://localhost/Evoria%20New/evoria/api/login.php",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (result.status === "success") {
        localStorage.setItem("user", JSON.stringify(result.user));

        const destination =
          result.user.role === "Admin"
            ? "/dashboard-admin"
            : "/dashboard-peserta";

        setRedirectPath(destination);

        setNotification({
          isOpen: true,
          type: "success",
          title: "Login Berhasil",
          message: result.message,
        });
      } else {
        setNotification({
          isOpen: true,
          type: "error",
          title: "Login Gagal",
          message: result.message,
        });
      }
    } catch (error) {
      console.error("Error:", error);

      setNotification({
        isOpen: true,
        type: "error",
        title: "Koneksi Bermasalah",
        message: "Gagal terhubung ke server. Silakan coba kembali.",
      });
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand">
          <img src={logoEvoria} alt="Logo Evoria" />
          <span>Evoria</span>
        </div>

        <div className="login-heading">
          <h1>Welcome to Evoria</h1>
          <p>discover exciting events waiting for you.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email address."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <div className="password-field">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              <img src={eyeIcon} alt="" />
            </button>
          </div>

          <button type="submit" className="login-button">
            Login
          </button>
        </form>

        <div className="register-link">
          <span>Don’t have an account?</span>
          <Link to="/register">Create Account</Link>
        </div>
      </section>

      <NotificationModal
        isOpen={notification.isOpen}
        type={notification.type}
        title={notification.title}
        message={notification.message}
        confirmText="Mengerti"
        onClose={closeNotification}
      />
    </main>
  );
}

export default Login;
