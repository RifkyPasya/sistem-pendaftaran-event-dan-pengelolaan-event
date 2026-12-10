
import { useEffect, useState } from "react";
import SidebarPeserta from "../components/SidebarPeserta";
import NotificationModal from "../components/NotificationModal";
import "../styles/my-events.css";

function MyEvents() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  const [notification, setNotification] = useState({
    isOpen: false,
    type: "info",
    title: "",
    message: "",
  });

  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const fetchMyEvents = async () => {
      try {
        const formData = new FormData();
        formData.append("idPengguna", user.idPengguna);

        const response = await fetch(
          "http://localhost/Evoria%20New/evoria/api/get_my_events.php",
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await response.json();

        if (!response.ok || !Array.isArray(data)) {
          throw new Error("Gagal mengambil data pendaftaran.");
        }

        setEvents(data);
      } catch (error) {
        console.error(error);
        setError("Gagal memuat daftar event.");
      } finally {
        setLoading(false);
      }
    };

    if (user.idPengguna) {
      fetchMyEvents();
    } else {
      setError("Silakan login kembali.");
      setLoading(false);
    }
  }, [user.idPengguna]);

  const handleCancelRegistration = (event) => {
    setSelectedEvent(event);

    setNotification({
      isOpen: true,
      type: "confirm",
      title: "Batalkan Pendaftaran?",
      message: `Apakah kamu yakin ingin membatalkan pendaftaran event "${event.namaEvent}"?`,
    });
  };

  const confirmCancelRegistration = async () => {
    if (!selectedEvent) return;

    const event = selectedEvent;

    setNotification((prev) => ({
      ...prev,
      isOpen: false,
    }));

    setCancellingId(event.idPendaftaran);

    try {
      const formData = new FormData();
      formData.append("idPendaftaran", event.idPendaftaran);
      formData.append("idPengguna", user.idPengguna);

      const response = await fetch(
        "http://localhost/Evoria%20New/evoria/api/cancel_registration.php",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok || result.status !== "success") {
        throw new Error(
          result.message || "Gagal membatalkan pendaftaran."
        );
      }

      setEvents((prevEvents) =>
        prevEvents.filter(
          (item) => item.idPendaftaran !== event.idPendaftaran
        )
      );

      setNotification({
        isOpen: true,
        type: "success",
        title: "Berhasil",
        message: result.message,
      });
      } catch (error) {
        console.error(error);

        setNotification({
          isOpen: true,
          type: "error",
          title: "Pembatalan Gagal",
          message:
            "Tidak dapat terhubung ke server. Silakan periksa koneksi dan coba kembali.",
        });
      } finally {
      setCancellingId(null);
      setSelectedEvent(null);
    }
  };

  const closeNotification = () => {
    setNotification((prev) => ({
      ...prev,
      isOpen: false,
    }));
    setSelectedEvent(null);
  };

  const formatDate = (date) => {
    return new Date(date + "T00:00:00").toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="my-events-page">
      <SidebarPeserta />

      <main className="my-events-main">
        <div className="my-events-heading">
          <h1>My Events</h1>
          <p>View all events you have registered for.</p>
        </div>

        <div className="my-event-cards">
          {loading ? (
            <p>Memuat daftar event...</p>
          ) : error ? (
            <p>{error}</p>
          ) : events.length === 0 ? (
            <p>Kamu belum mendaftar event apa pun.</p>
          ) : (
            events.map((event) => (
              <div className="my-event-card" key={event.idPendaftaran}>
                <div
                  className="my-event-image"
                  style={{
                    backgroundImage: event.gambar
                      ? `url("/uploads/${event.gambar}")`
                      : "none",
                  }}
                >
                  {event.gambar && (
                    <img
                      src={`/uploads/${event.gambar}`}
                      alt={event.namaEvent}
                    />
                  )}
                </div>

                <div className="my-event-information">
                  <h3>{event.namaEvent}</h3>
                  <p>{formatDate(event.tanggalEvent)}</p>
                  <p>{event.lokasi}</p>

                  <button type="button" disabled>
                    {event.status}
                  </button>

                  <button
                    type="button"
                    className="cancel-registration-button"
                    onClick={() => handleCancelRegistration(event)}
                    disabled={cancellingId === event.idPendaftaran}
                  >
                    {cancellingId === event.idPendaftaran
                      ? "Cancelling..."
                      : "Cancel Registration"}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      <NotificationModal
        isOpen={notification.isOpen}
        type={notification.type}
        title={notification.title}
        message={notification.message}
        confirmText={
          notification.type === "confirm"
            ? "Ya, Batalkan"
            : "Mengerti"
        }
        cancelText="Batal"
        onConfirm={
          notification.type === "confirm"
            ? confirmCancelRegistration
            : closeNotification
        }
        onClose={closeNotification}
      />
    </div>
  );
}

export default MyEvents;
