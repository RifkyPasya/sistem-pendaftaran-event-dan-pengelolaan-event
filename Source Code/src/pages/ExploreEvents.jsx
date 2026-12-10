
import { useEffect, useState } from "react";
import SidebarPeserta from "../components/SidebarPeserta";
import "../styles/explore-events.css";
import { useNavigate } from "react-router-dom";

function ExploreEvents() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="explore-events">
      <SidebarPeserta />

      <main className="explore-main-content">
        <h1 className="explore-heading">
          Explore Events
        </h1>

        <p className="explore-subtitle">
          Discover and explore events that match your interest.
        </p>

        <div className="explore-event-cards">
          {loading ? (
            <p>Memuat data event...</p>
          ) : error ? (
            <p>{error}</p>
          ) : events.length === 0 ? (
            <p>Belum ada event tersedia.</p>
          ) : (
            events.map((event) => (
              <div
                className="explore-event-card"
                key={event.idEvent}
              >
                <div
                  className="explore-event-image"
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

                <h3 className="explore-event-name">
                  {event.namaEvent}
                </h3>

                <div className="explore-event-date">
                  {new Date(
                    `${event.tanggalEvent}T00:00:00`
                  ).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>

                <div className="explore-event-location">
                  {event.lokasi}
                </div>

                <button
                  type="button"
                  className="view-detail-button"
                  onClick={() =>
                    navigate(`/detail-event-peserta/${event.idEvent}`)
                  }
                >
                  View Details
                </button>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default ExploreEvents;
