
import { useEffect, useState } from "react";
import SidebarAdmin from "../components/SidebarAdmin";
import NotificationModal from "../components/NotificationModal";
import "../styles/manage-events.css";
import { useNavigate } from "react-router-dom";

function ManageEvents() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [notification, setNotification] = useState({
    isOpen: false,
    type: "info",
    title: "",
    message: "",
  });

  const [selectedEventId, setSelectedEventId] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(
          "http://localhost/Evoria%20New/evoria/api/get_events.php"
        );

        const data = await response.json();

        if (!response.ok || !Array.isArray(data)) {
          throw new Error(data.message || "Gagal mengambil data event.");
        }

        setEvents(data);
      } catch (err) {
        console.error("Error:", err);
        setError("Gagal memuat data event.");
      }finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Menampilkan konfirmasi penghapusan
  const handleDelete = (idEvent) => {
    setSelectedEventId(idEvent);

    setNotification({
      isOpen: true,
      type: "confirm",
      title: "Hapus Event?",
      message: "Apakah kamu yakin ingin menghapus event ini? Data pendaftaran terkait juga akan terhapus.",
    });
  };

  // Menjalankan penghapusan event
  const confirmDelete = async () => {
    if (!selectedEventId) return;

    const idEvent = selectedEventId;

    setNotification((prev) => ({
      ...prev,
      isOpen: false,
    }));

    const formData = new FormData();
    formData.append("idEvent", idEvent);

    try {
      const response = await fetch(
        "http://localhost/Evoria%20New/evoria/api/delete_event.php",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok || result.status !== "success") {
        throw new Error(result.message || "Gagal menghapus event.");
      }

      setEvents((prevEvents) =>
        prevEvents.filter(
          (event) => String(event.idEvent) !== String(idEvent)
        )
      );

      setNotification({
        isOpen: true,
        type: "success",
        title: "Event Berhasil Dihapus",
        message: result.message,
      });
    } catch (err) {
      console.error("Error:", err);

      setNotification({
        isOpen: true,
        type: "error",
        title: "Gagal Menghapus Event",
        message: err.message || "Terjadi kesalahan saat menghapus event.",
      });
    } finally {
      setSelectedEventId(null);
    }
  };

  const closeNotification = () => {
    setNotification((prev) => ({
      ...prev,
      isOpen: false,
    }));

    setSelectedEventId(null);
  };

  return (
    <div className="manage-events-page">
      <SidebarAdmin />

      <main className="manage-events-main">
        <header className="manage-events-heading">
          <h1>Daftar Event</h1>
          <p>Lihat dan kelola seluruh event yang tersedia dalam sistem.</p>
        </header>

        <div className="manage-event-cards">
          {loading ? (
            <p>Memuat data event...</p>
          ) : error ? (
            <p>{error}</p>
          ) : events.length === 0 ? (
            <p>Belum ada event.</p>
          ) : (
            events.map((event) => (
              <div className="manage-event-card" key={event.idEvent}>
                <div
                  className="manage-event-image"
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

                <div className="manage-event-information">
                  <h3>{event.namaEvent}</h3>

                  <p>
                    {new Date(
                      `${event.tanggalEvent}T00:00:00`
                    ).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>

                  <p>{event.lokasi}</p>

                  <span>
                    {event.jumlahPeserta} / {event.kuota} participants
                  </span>

                  <div className="manage-event-actions">
                    <button
                      className="detail-event-admin"
                      onClick={() =>
                        navigate(`/detail-event-admin/${event.idEvent}`)
                      }
                    >
                      Detail Event
                    </button>

                    <button
                      className="edit-event-admin"
                      onClick={() =>
                        navigate(`/edit-event/${event.idEvent}`)
                      }
                    >
                      ✎
                    </button>

                    <button
                      className="delete-event-admin"
                      onClick={() => handleDelete(event.idEvent)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="23"
                        height="23"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 6h18" />
                        <path d="M8 6V4h8v2" />
                        <path d="M19 6l-1 14H6L5 6" />
                        <path d="M10 11v5" />
                        <path d="M14 11v5" />
                      </svg>
                    </button>
                  </div>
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
            ? "Ya, Hapus"
            : "Mengerti"
        }
        cancelText="Batal"
        onConfirm={
          notification.type === "confirm"
            ? confirmDelete
            : closeNotification
        }
        onClose={closeNotification}
      />
    </div>
  );
}

export default ManageEvents;
