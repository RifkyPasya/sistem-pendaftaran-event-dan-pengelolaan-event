
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import SidebarPeserta from "../components/SidebarPeserta";
import NotificationModal from "../components/NotificationModal";
import "../styles/register-event-peserta.css";

function RegisterEventPeserta() {
  const navigate = useNavigate();
  const { id } = useParams();

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [nomorTelepon, setNomorTelepon] = useState("");
  const [institusi, setInstitusi] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [notification, setNotification] = useState({
    isOpen: false,
    type: "info",
    title: "",
    message: "",
  });

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await fetch(
          "http://localhost/Evoria%20New/evoria/api/get_events.php"
        );

        const data = await response.json();

        if (!response.ok || !Array.isArray(data)) {
          throw new Error("Gagal mengambil data event.");
        }

        const selectedEvent = data.find(
          (item) => String(item.idEvent) === String(id)
        );

        if (!selectedEvent) {
          setError("Event tidak ditemukan.");
          return;
        }

        setEvent(selectedEvent);
      } catch (error) {
        console.error(error);
        setError("Gagal terhubung ke server.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const formatDate = (date) => {
    return new Date(date + "T00:00:00").toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const closeNotification = () => {
    const isSuccess = notification.type === "success";

    setNotification((prev) => ({
      ...prev,
      isOpen: false,
    }));

    if (isSuccess) {
      navigate("/my-events");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user.idPengguna) {
      setNotification({
        isOpen: true,
        type: "error",
        title: "Sesi Login Berakhir",
        message: "Silakan login kembali untuk melanjutkan pendaftaran.",
      });
      return;
    }

    const formData = new FormData();
    formData.append("idPengguna", user.idPengguna);
    formData.append("idEvent", id);
    formData.append("nomorTelepon", nomorTelepon);
    formData.append("institusi", institusi);

    setSubmitting(true);

    try {
      const response = await fetch(
        "http://localhost/Evoria%20New/evoria/api/register_event.php",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok || result.status !== "success") {
        throw new Error(result.message || "Pendaftaran event gagal.");
      }

      setNotification({
        isOpen: true,
        type: "success",
        title: "Pendaftaran Berhasil",
        message: result.message,
      });
    } catch (error) {
      console.error("Error:", error);

      setNotification({
        isOpen: true,
        type: "error",
        title: "Pendaftaran Gagal",
        message: error.message || "Gagal terhubung ke server.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="register-event-peserta">
      <SidebarPeserta />

      <main className="register-event-main">
        <div className="register-event-heading">
          <h1>Event Registration</h1>
          <p>
            Complete the form below to register for this event.
          </p>
        </div>

        <section className="registration-card">
          <div className="registration-card-heading">
            <h2>Registration Information</h2>
            <p>
              Please complete your information to register for this event.
            </p>
          </div>

          {/* Informasi Event */}
          <div className="registration-event-info">
            {loading ? (
              <p>Memuat informasi event...</p>
            ) : error ? (
              <p>{error}</p>
            ) : (
              <>
                <h3>{event.namaEvent}</h3>
                <p>
                  {formatDate(event.tanggalEvent)} | {event.lokasi}
                </p>
              </>
            )}
          </div>

          {/* Form Registration */}
          <form
            className="registration-form"
            onSubmit={handleSubmit}
          >
            <div className="registration-form-group">
              <label htmlFor="nama-lengkap">Nama lengkap</label>
              <input
                type="text"
                id="nama-lengkap"
                name="nama"
                value={user.nama || ""}
                readOnly
              />
            </div>

            <div className="registration-form-group">
              <label htmlFor="email-peserta">Email</label>
              <input
                type="email"
                id="email-peserta"
                name="email"
                value={user.email || ""}
                readOnly
              />
            </div>

            <div className="registration-form-group">
              <label htmlFor="nomor-telepon">Nomor telepon</label>
              <input
                type="tel"
                id="nomor-telepon"
                name="telepon"
                placeholder="Masukkan nomor telepon"
                value={nomorTelepon}
                onChange={(e) => setNomorTelepon(e.target.value)}
                required
              />
            </div>

            <div className="registration-form-group">
              <label htmlFor="institusi">Institusi</label>
              <input
                type="text"
                id="institusi"
                name="institusi"
                placeholder="Masukkan nama institusi"
                value={institusi}
                onChange={(e) => setInstitusi(e.target.value)}
                required
              />
            </div>

            <div className="registration-actions">
              <button
                type="submit"
                className="submit-registration-button"
                disabled={loading || !!error || submitting}
              >
                {submitting ? "Submitting..." : "Submit Registration"}
              </button>

              <button
                type="button"
                className="back-detail-button"
                onClick={() => navigate(-1)}
              >
                Back to event details
              </button>
            </div>
          </form>
        </section>
      </main>

      <NotificationModal
        isOpen={notification.isOpen}
        type={notification.type}
        title={notification.title}
        message={notification.message}
        confirmText="Mengerti"
        onClose={closeNotification}
      />
    </div>
  );
}

export default RegisterEventPeserta;
