
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard-peserta.css";
import SidebarPeserta from "../components/SidebarPeserta";

function DashboardPeserta() {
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
          throw new Error("Gagal mengambil data event.");
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const upcomingEvents = data
          .filter((event) => {
            const eventDate = new Date(
              `${event.tanggalEvent}T00:00:00`
            );

            return eventDate >= today;
          })
          .sort(
            (a, b) =>
              new Date(`${a.tanggalEvent}T00:00:00`) -
              new Date(`${b.tanggalEvent}T00:00:00`)
          )
          .slice(0, 3);

        setEvents(upcomingEvents);
      } catch (err) {
        console.error("Error:", err);
        setError("Gagal memuat data event.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getDaysLeft = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const eventDate = new Date(`${date}T00:00:00`);
    const difference = eventDate - today;

    return Math.ceil(difference / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="dashboard-peserta">
      <SidebarPeserta />

      <main className="main-content">
        <h1 className="main-heading">
          Find Your Next Experience
        </h1>

        <p className="main-subtitle">
          Explore exciting events, discover new interests, and make every moment memorable.
        </p>

        <section className="welcome-banner">
          <h2>Discover Events That Inspire You</h2>

          <p>
            Find exciting experiences and make your next moment unforgettable
          </p>

          <div className="banner-decoration"></div>
          <div className="banner-circle"></div>
        </section>

        <section className="featured-section">
          <h2>Upcoming Events</h2>

          <p>
            Explore upcoming events, discover exciting experiences, and find the
            perfect opportunities to learn, connect, and create memorable moments.
          </p>
        </section>

        <div className="event-cards">
          {loading ? (
            <p>Memuat data event...</p>
          ) : error ? (
            <p>{error}</p>
          ) : events.length === 0 ? (
            <p>Belum ada event mendatang.</p>
          ) : (
            events.map((event) => (
              <div
                className="event-card"
                key={event.idEvent}
                onClick={() =>
                  navigate(`/detail-event-peserta/${event.idEvent}`)
                }
              >
              <div
                className="event-image"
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

                <div className="event-badge">
                  {getDaysLeft(event.tanggalEvent)} Days Left
                </div>

                <h3 className="event-name">
                  {event.namaEvent}
                </h3>

                <div className="event-date">
                  <span>{formatDate(event.tanggalEvent)}</span>
                </div>

                <div className="event-location">
                  <span className="location-text">
                    {event.lokasi}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default DashboardPeserta;
