
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import SidebarAdmin from "../components/SidebarAdmin";
import "../styles/detail-event-admin.css";

function DetailEventAdmin() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
          (item) => String(item.idEvent) === id
        );

        if (!selectedEvent) {
          throw new Error("Event tidak ditemukan.");
        }

        setEvent(selectedEvent);
      } catch (err) {
        console.error("Error:", err);
        setError("Gagal memuat data event.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const formatTanggal = (tanggal) => {
    return new Date(`${tanggal}T00:00:00`).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="detail-event-admin-page">
      <SidebarAdmin />

      <main className="detail-event-admin-main">
        <header className="detail-event-admin-heading">
          <h1>Detail Event</h1>
          <p>Lihat informasi lengkap mengenal event yang dipilih.</p>
        </header>

        {loading ? (
          <p>Memuat data event...</p>
        ) : error ? (
          <div className="detail-event-admin-error">
            {error}
          </div>
        ) : (
          <>
            <div className="admin-event-detail-card">
            <div
              className="admin-event-detail-image"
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

              <div className="admin-event-detail-information">
                <h2>{event.namaEvent}</h2>
                <p>{formatTanggal(event.tanggalEvent)}</p>
                <p>{event.lokasi}</p>
                <p>
                  Registered Participants: {event.jumlahPeserta} / {event.kuota}
                </p>
                <p>{event.deskripsi}</p>
              </div>
            </div>

            <div className="admin-organizer-detail-card">
              <h3>Informasi Tambahan</h3>

              <div className="admin-organizer-information">
                <div>
                  <span>Organizer Name</span>
                  <p>{event.namaPenyelenggara}</p>
                </div>

                <div>
                  <span>Contact Number</span>
                  <p>{event.kontakPenyelenggara}</p>
                </div>

                <div>
                  <span>Email Address</span>
                  <p>{event.emailPenyelenggara}</p>
                </div>
              </div>
            </div>
          </>
        )}

        <div className="admin-detail-event-actions">
          <button
            className="back-to-events-admin"
            onClick={() => navigate("/manage-events")}
          >
            Kembali ke Daftar Event
          </button>
        </div>
      </main>
    </div>
  );
}

export default DetailEventAdmin;
