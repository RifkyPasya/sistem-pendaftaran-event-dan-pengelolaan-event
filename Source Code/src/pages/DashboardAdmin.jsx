
import { useEffect, useState } from "react";
import SidebarAdmin from "../components/SidebarAdmin";

function DashboardAdmin() {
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

  // Menghitung total peserta dari seluruh event
  const totalParticipants = events.reduce(
    (total, event) => total + Number(event.jumlahPeserta),
    0
  );

  // Mengambil maksimal 3 event yang akan datang
  const today = new Date().toISOString().split("T")[0];

  const upcomingEvents = events
    .filter((event) => event.tanggalEvent >= today)
    .sort((a, b) =>
      a.tanggalEvent.localeCompare(b.tanggalEvent)
    )
    .slice(0, 3);

  return (
    <div className="dashboard-admin-page">
      <SidebarAdmin />

      <main className="dashboard-admin-main">
        <header className="dashboard-admin-heading">
          <h1>Dashboard Overview</h1>
          <p>
            Manage events, monitor registrations, and keep everything organized.
          </p>
        </header>

        <section className="admin-statistics">
          <div className="admin-stat-card">
            <p>Total Events</p>
            <h2>
              {loading ? "..." : error ? "-" : events.length}
            </h2>
            <span>Events currently managed.</span>
          </div>

          <div className="admin-stat-card">
            <p>Total Participants</p>
            <h2>
              {loading ? "..." : error ? "-" : totalParticipants}
            </h2>
            <span>Registered participants</span>
          </div>
        </section>

        <section className="upcoming-events-section">
          <div className="upcoming-events-heading">
            <h2>Upcoming Events</h2>
            <p>Your next scheduled events and registration progress.</p>
          </div>

                                  <div
              className={`upcoming-events-card ${
                !loading && (error || upcomingEvents.length === 0)
                  ? "empty"
                  : ""
              }`}
            >
            {loading ? (
              <p>Memuat data event...</p>
            ) : error ? (
              <p>{error}</p>
            ) : upcomingEvents.length === 0 ? (
              <p>Belum ada event mendatang.</p>
            ) : (
              upcomingEvents.map((event) => {
                const tanggal = new Date(
                  `${event.tanggalEvent}T00:00:00`
                );

                const tanggalTampil = tanggal
                  .getDate()
                  .toString()
                  .padStart(2, "0");

                const bulanTampil = tanggal
                  .toLocaleDateString("en-US", {
                    month: "short",
                  })
                  .toUpperCase();

                return (
                  <div
                    className="upcoming-event-item"
                    key={event.idEvent}
                  >
                    <div className="upcoming-event-date">
                      {tanggalTampil} {bulanTampil}
                    </div>

                    <div className="upcoming-event-info">
                      <h3>{event.namaEvent}</h3>
                      <p>{event.lokasi}</p>
                    </div>

                    <div className="upcoming-event-participants">
                      <span>Registered Participants</span>
                      <h4>
                        {event.jumlahPeserta} / {event.kuota}
                      </h4>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default DashboardAdmin;
