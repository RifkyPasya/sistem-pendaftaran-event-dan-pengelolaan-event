
import { useState } from "react";
import SidebarAdmin from "../components/SidebarAdmin";
import NotificationModal from "../components/NotificationModal";
import "../styles/create-event.css";

function CreateEvent() {
  const [notification, setNotification] = useState({
    isOpen: false,
    type: "info",
    title: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    try {
      const response = await fetch(
        "http://localhost/Evoria%20New/evoria/api/create_event.php",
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
          title: "Event Gagal Dibuat",
          message:
            result.message ||
            "Event belum dapat dibuat. Silakan periksa kembali data yang dimasukkan.",
        });
        return;
      }

      form.reset();

      setNotification({
        isOpen: true,
        type: "success",
        title: "Event Berhasil Dibuat",
        message: "Event berhasil ditambahkan dan siap ditampilkan kepada peserta.",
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
    <div className="create-event-page">
      <SidebarAdmin />

      <main className="create-event-main">
        <header className="create-event-heading">
          <h1>Create Event</h1>
          <p>Masukkan informasi event yang akan ditampilkan kepada peserta.</p>
        </header>

        <form
          className="create-event-form"
          onSubmit={handleSubmit}
        >
          <h2>Event Information</h2>

          <div className="create-event-fields">
            <div className="create-event-field">
              <label>Nama Event</label>
              <input
                type="text"
                name="namaEvent"
                placeholder="Masukkan nama event"
                required
              />
            </div>

            <div className="create-event-field">
              <label>Deskripsi Event</label>
              <textarea
                name="deskripsi"
                placeholder="Masukkan deskripsi event"
                required
              />
            </div>

            <div className="create-event-field">
              <label>Tanggal Event</label>
              <input
                type="date"
                name="tanggalEvent"
                required
              />
            </div>

            <div className="create-event-field">
              <label>Lokasi</label>
              <input
                type="text"
                name="lokasi"
                placeholder="Masukkan lokasi event"
                required
              />
            </div>

            <div className="create-event-field">
              <label>Kuota Peserta</label>
              <input
                type="number"
                name="kuota"
                min="1"
                placeholder="Masukkan kuota peserta"
                required
              />
            </div>

            <div className="create-event-field">
              <label>Gambar Event</label>
              <input
                type="file"
                name="gambar"
                accept="image/*"
                required
              />
            </div>
          </div>

          <h2>Informasi Penyelenggara</h2>

          <div className="create-event-fields organizer-fields">
            <div className="create-event-field">
              <label>Nama Penyelenggara</label>
              <input
                type="text"
                name="namaPenyelenggara"
                placeholder="Masukkan nama penyelenggara"
                required
              />
            </div>

            <div className="create-event-field">
              <label>Kontak Penyelenggara</label>
              <input
                type="text"
                name="kontakPenyelenggara"
                placeholder="Masukkan nomor kontak"
                required
              />
            </div>

            <div className="create-event-field">
              <label>Email Penyelenggara</label>
              <input
                type="email"
                name="emailPenyelenggara"
                placeholder="Masukkan email penyelenggara"
                required
              />
            </div>
          </div>

          <div className="create-event-actions">
            <button
              type="reset"
              className="cancel-create-event"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-create-event"
            >
              Create Event
            </button>
          </div>
        </form>
      </main>

      <NotificationModal
        isOpen={notification.isOpen}
        type={notification.type}
        title={notification.title}
        message={notification.message}
        confirmText="Mengerti"
        onClose={() =>
          setNotification((prev) => ({
            ...prev,
            isOpen: false,
          }))
        }
      />
    </div>
  );
}

export default CreateEvent;
