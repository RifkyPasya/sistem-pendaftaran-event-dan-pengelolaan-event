
import { useEffect, useState } from "react";
import SidebarPeserta from "../components/SidebarPeserta";
import "../styles/detail-event-peserta.css";
import { useNavigate, useParams } from "react-router-dom";

function DetailEventPeserta() {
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

  return (
    <div className="detail-event-peserta">
      <SidebarPeserta />

      <main className="detail-main-content">
        <div className="detail-heading">
          <h1>Event Details</h1>
          <p>
            Explore event information before completing your registration.
          </p>
        </div>

        {loading ? (
          <p>Memuat detail event...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
            {/* Informasi Event */}
            <section className="event-detail-card">
              <div
                className="detail-event-image"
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

              <div className="detail-event-information">
                <h2>{event.namaEvent}</h2>

                <p className="detail-event-date">
                  {new Date(
                    `${event.tanggalEvent}T00:00:00`
                  ).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>

                <p className="detail-event-location">
                  {event.lokasi}
                </p>

                <p className="detail-event-quota">
                  {event.jumlahPeserta} / {event.kuota} peserta terdaftar
                </p>

                <p className="detail-event-description">
                  {event.deskripsi}
                </p>
              </div>
            </section>

            {/* Informasi Penyelenggara */}
            <section className="organizer-detail-card">
              <h2>Informasi Penyelenggara</h2>

              <div className="organizer-information">
                <div className="organizer-item">
                  <span>Nama penyelenggara</span>
                  <strong>{event.namaPenyelenggara}</strong>
                </div>

                <div className="organizer-item">
                  <span>Kontak penyelenggara</span>
                  <strong>{event.kontakPenyelenggara}</strong>
                </div>

                <div className="organizer-item">
                  <span>Email penyelenggara</span>
                  <strong>{event.emailPenyelenggara}</strong>
                </div>
              </div>
            </section>

            {/* Tombol Aksi */}
            <div className="detail-event-actions">
              <button
                type="button"
                className="back-to-explore"
                onClick={() => navigate("/explore-events")}
              >
                Back to Explore Events
              </button>

              <button
                type="button"
                className="register-event-button"
                onClick={() =>
                  navigate(`/register-event-peserta/${id}`)
                }
              >
                Register now
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default DetailEventPeserta;
