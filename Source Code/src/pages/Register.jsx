
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import NotificationModal from "../components/NotificationModal";
import "../styles/register.css";
import eyeIcon from "../assets/eye.svg";
import logoEvoria from "../assets/evoria-ikon-mirip-b.svg";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState({
    nama: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [notification, setNotification] = useState({
    isOpen: false,
    type: "info",
    title: "",
    message: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const closeNotification = () => {
    const isSuccess = notification.type === "success";

    setNotification((prev) => ({
      ...prev,
      isOpen: false,
    }));

    if (isSuccess) {
      navigate("/");
    }
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();

  // Validasi password
  if (form.password !== form.confirmPassword) {
    setNotification({
      isOpen: true,
      type: "error",
      title: "Password Tidak Cocok",
      message:
        "Password dan konfirmasi password tidak sama. Silakan periksa kembali.",
    });
    return;
  }

  const formData = new FormData();
  formData.append("nama", form.nama);
  formData.append("email", form.email);
  formData.append("password", form.password);

  try {
    const response = await fetch(
      "http://localhost/Evoria%20New/evoria/api/register.php",
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await response.json();

    if (result.status === "success") {
      setNotification({
        isOpen: true,
        type: "success",
        title: "Registrasi Berhasil",
        message: result.message,
      });
      return;
    }

    if (result.message === "Email sudah terdaftar.") {
      setNotification({
        isOpen: true,
        type: "error",
        title: "Email Sudah Digunakan",
        message:
          "Email ini sudah terdaftar. Silakan gunakan email lain untuk membuat akun.",
      });
      return;
    }

    setNotification({
      isOpen: true,
      type: "error",
      title: "Registrasi Gagal",
      message: result.message || "Gagal membuat akun. Silakan coba kembali.",
    });

  } catch (error) {
    console.error("Error:", error);

    setNotification({
      isOpen: true,
      type: "error",
      title: "Koneksi Bermasalah",
      message:
        "Tidak dapat menghubungi server. Pastikan Apache dan MySQL di XAMPP berjalan, lalu coba kembali.",
    });
  }
};

  return (
    <main className="register-page">
      <section className="register-card">
        <div className="register-brand">
          <img src={logoEvoria} alt="Logo Evoria" />
          <span>Evoria</span>
        </div>

        <div className="register-heading">
          <span>CREATE YOUR ACCOUNT</span>
          <h1>Join Evoria Today</h1>
          <p>
            Create an account to discover and join exciting events.
          </p>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <label htmlFor="fullname">Full Name</label>
          <input
            id="fullname"
            name="nama"
            type="text"
            placeholder="Enter your full name."
            value={form.nama}
            onChange={handleChange}
            required
          />

          <label htmlFor="register-email">Email Address</label>
          <input
            id="register-email"
            name="email"
            type="email"
            placeholder="Enter your email address."
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="register-password">Password</label>
          <div className="register-password-field">
            <input
              id="register-password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password."
              value={form.password}
              onChange={handleChange}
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

          <label htmlFor="confirm-password">Confirm Password</label>
          <div className="register-password-field">
            <input
              id="confirm-password"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Re-enter your password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              aria-label="Toggle confirm password visibility"
            >
              <img src={eyeIcon} alt="" />
            </button>
          </div>

          <button type="submit" className="register-button">
            Create Account
          </button>
        </form>

        <div className="register-login-link">
          <span>Already have an account?</span>
          <Link to="/">Login</Link>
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

export default Register;
