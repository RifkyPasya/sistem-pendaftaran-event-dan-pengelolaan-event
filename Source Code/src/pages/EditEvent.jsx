
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SidebarAdmin from "../components/SidebarAdmin";
import NotificationModal from "../components/NotificationModal";
import "../styles/edit-event.css";

function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState({
    namaEvent: "",
    deskripsi: "",
    tanggalEvent: "",
    lokasi: "",
    kuota: "",
    namaPenyelenggara: "",
    kontakPenyelenggara: "",
    emailPenyelenggara: "",
  });

  const [gambarLama, setGambarLama] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
          (item) => String(item.idEvent) === id
        );

        if (!selectedEvent) {
          throw new Error("Event tidak ditemukan.");
        }

        setEvent({
          namaEvent: selectedEvent.namaEvent,
          deskripsi: selectedEvent.deskripsi,
          tanggalEvent: selectedEvent.tanggalEvent,
          lokasi: selectedEvent.lokasi,
          kuota: selectedEvent.kuota,
          namaPenyelenggara: selectedEvent.namaPenyelenggara,
          kontakPenyelenggara: selectedEvent.kontakPenyelenggara,
          emailPenyelenggara: selectedEvent.emailPenyelenggara,
        });

        setGambarLama(selectedEvent.gambar || "");
      } catch (err) {
        console.error("Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEvent((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const closeNotification = () => {
    const isSuccess = notification.type === "success";

    setNotification((prev) => ({
      ...prev,
      isOpen: false,
    }));

    if (isSuccess) {
      navigate("/manage-events");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    formData.append("idEvent", id);

    try {
      const response = await fetch(
        "http://localhost/Evoria%20New/evoria/api/update_event.php",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok || result.status !== "success") {
        setNotification({
          isOpen: true,
          type: "error",
          title: "Perubahan Gagal Disimpan",
          message:
            result.message ||
            "Informasi event belum berhasil diperbarui. Silakan coba kembali.",
        });
        return;
      }

      setNotification({
        isOpen: true,
        type: "success",
        title: "Event Berhasil Diperbarui",
        message: "Perubahan informasi event berhasil disimpan.",
      });
    } catch (error) {
      console.error("Error:", error);

      setNotification({
        isOpen: true,
        type: "error",
        title: "Koneksi Bermasalah",
        message:
          "Tidak dapat terhubung ke server. Silakan coba kembali beberapa saat lagi.",
      });
    }
  };

  return (
    <div className="edit-event-page">
      <SidebarAdmin />

      <main className="edit-event-main">
        <header className="edit-event-heading">
          <h1>Edit Event</h1>
          <p>Perbarui informasi event yang telah dibuat.</p>
        </header>

        {loading ? (
          <p>Memuat data event...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <form
            className="edit-event-form"
            onSubmit={handleSubmit}
          >
            <div className="edit-event-fields">
              <div className="edit-event-field full-width">
                <label>Nama Event</label>
                <input
                  type="text"
                  name="namaEvent"
                  value={event.namaEvent}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="edit-event-field full-width">
                <label>Deskripsi Event</label>
                <textarea
                  name="deskripsi"
                  value={event.deskripsi}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="edit-event-field">
                <label>Tanggal Event</label>
                <input
                  type="date"
                  name="tanggalEvent"
                  value={event.tanggalEvent}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="edit-event-field">
                <label>Lokasi</label>
                <input
                  type="text"
                  name="lokasi"
                  value={event.lokasi}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="edit-event-field">
                <label>Kuota Peserta</label>
                <input
                  type="number"
                  name="kuota"
                  min="1"
                  value={event.kuota}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="edit-event-field">
                <label>Gambar Event</label>
                <input
                  type="file"
                  name="gambar"
                  accept="image/jpeg,image/png,image/webp"
                />
                {gambarLama && (
                  <p>Gambar saat ini: {gambarLama}</p>
                )}
              </div>
            </div>

            <h2>Informasi Penyelenggara</h2>

            <div className="edit-event-fields organizer-fields">
              <div className="edit-event-field">
                <label>Nama Penyelenggara</label>
                <input
                  type="text"
                  name="namaPenyelenggara"
                  value={event.namaPenyelenggara}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="edit-event-field">
                <label>Kontak Penyelenggara</label>
                <input
                  type="text"
                  name="kontakPenyelenggara"
                  value={event.kontakPenyelenggara}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="edit-event-field">
                <label>Email Penyelenggara</label>
                <input
                  type="email"
                  name="emailPenyelenggara"
                  value={event.emailPenyelenggara}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="edit-event-actions">
              <button
                type="button"
                className="cancel-edit-event"
                onClick={() => navigate("/manage-events")}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="save-edit-event"
              >
                Save Changes
              </button>
            </div>
          </form>
        )}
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

export default EditEvent;
