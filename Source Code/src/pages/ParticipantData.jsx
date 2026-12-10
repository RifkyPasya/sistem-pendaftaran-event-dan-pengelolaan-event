
import { useEffect, useState } from "react";
import SidebarAdmin from "../components/SidebarAdmin";
import "../styles/participant-data.css";

function ParticipantData() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState("");
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Mengambil daftar event
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(
          "http://localhost/Evoria%20New/evoria/api/get_events.php"
        );

        const result = await response.json();

        if (Array.isArray(result)) {
          setEvents(result);

          if (result.length > 0) {
            setSelectedEvent(String(result[0].idEvent));
          }
        } else {
          setError("Gagal mengambil daftar event.");
        }
      } catch (error) {
        setError("Tidak dapat terhubung ke server.");
      }
    };

    fetchEvents();
  }, []);

  // Mengambil peserta berdasarkan event yang dipilih
  useEffect(() => {
    if (!selectedEvent) {
      setParticipants([]);
      return;
    }

    const fetchParticipants = async () => {
      setLoading(true);
      setError("");

      try {
        const formData = new FormData();
        formData.append("idEvent", selectedEvent);

        const response = await fetch(
          "http://localhost/Evoria%20New/evoria/api/get_participants.php",
          {
            method: "POST",
            body: formData,
          }
        );

        const result = await response.json();

        if (Array.isArray(result)) {
          setParticipants(result);
        } else {
          setParticipants([]);
          setError(result.message || "Gagal mengambil data peserta.");
        }
      } catch (error) {
        setParticipants([]);
        setError("Tidak dapat terhubung ke server.");
      } finally {
        setLoading(false);
      }
    };

    fetchParticipants();
  }, [selectedEvent]);

  return (
    <div className="participant-data-page">
      <SidebarAdmin />

      <main className="participant-data-main">
        {/* Heading */}
        <header className="participant-data-heading">
          <h1>Participant Data</h1>
          <p>Lihat daftar peserta yang telah mendaftar pada event</p>
        </header>

        {/* Pilih Event */}
        <div className="participant-event-filter">
          <label htmlFor="select-event">Pilih Event</label>

          <div className="participant-event-select">
            <select
              id="select-event"
              value={selectedEvent}
              onChange={(e) => setSelectedEvent(e.target.value)}
            >
              {events.length === 0 && (
                <option value="">Belum ada event</option>
              )}

              {events.map((event) => (
                <option key={event.idEvent} value={event.idEvent}>
                  {event.namaEvent}
                </option>
              ))}
            </select>

            <span className="participant-select-arrow">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.98657 5.97998L6.10657 9.11331C6.99991 9.99998 7.43991 10.4466 7.99324 10.4466C8.54657 10.4466 8.99324 9.99998 9.87991 9.11331L13.0132 5.97998"
                  stroke="#858A86"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>

        {/* Tabel Data Peserta */}
        <div className="participant-data-container">
          {/* Header Tabel */}
          <div className="participant-table-header">
            <span>No.</span>
            <span>Nama Peserta</span>
            <span>Email</span>
            <span>No. Telepon</span>
            <span>Institusi</span>
          </div>

          {loading ? (
            <div className="participant-table-row">
              <span>Memuat data peserta...</span>
            </div>
          ) : error ? (
            <div className="participant-table-row">
              <span>{error}</span>
            </div>
          ) : participants.length > 0 ? (
            participants.map((participant, index) => (
              <div key={participant.idPendaftaran}>
                <div className="participant-table-row">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{participant.nama}</span>
                  <span>{participant.email}</span>
                  <span>{participant.nomorTelepon}</span>
                  <span>{participant.institusi}</span>
                </div>

                {index !== participants.length - 1 && (
                  <div className="participant-table-divider"></div>
                )}
              </div>
            ))
) : null}
        </div>
      </main>
    </div>
  );
}

export default ParticipantData;
