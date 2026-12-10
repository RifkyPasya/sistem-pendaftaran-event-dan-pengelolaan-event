
import "../styles/notification-modal.css";

function NotificationModal({
  isOpen,
  type = "info",
  title,
  message,
  onConfirm,
  onClose,
  confirmText,
  cancelText = "Batal",
}) {
  if (!isOpen) return null;

  const isConfirm = type === "confirm";

  const icon = {
    success: "✓",
    error: "!",
    info: "i",
    confirm: "?",
  };

  const defaultTitle = {
    success: "Berhasil",
    error: "Terjadi Kesalahan",
    info: "Informasi",
    confirm: "Konfirmasi",
  };

  return (
    <div className="notification-overlay">
      <div
        className={`notification-card notification-${type}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="notification-title"
      >
        <div className="notification-icon">
          {icon[type] || "i"}
        </div>

        <h2 id="notification-title">
          {title || defaultTitle[type] || "Informasi"}
        </h2>

        <p>{message}</p>

        <div className="notification-actions">
          {isConfirm && (
            <button
              type="button"
              className="notification-cancel"
              onClick={onClose}
            >
              {cancelText}
            </button>
          )}

          <button
            type="button"
            className="notification-confirm"
            onClick={isConfirm ? onConfirm : onClose}
          >
            {confirmText || (isConfirm ? "Ya, Lanjutkan" : "Mengerti")}
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotificationModal;
