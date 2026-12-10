
<?php
require_once "koneksi.php";

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode([
        "status" => "error",
        "message" => "Metode request tidak valid."
    ]);
    exit;
}

$idEvent = filter_input(INPUT_POST, "idEvent", FILTER_VALIDATE_INT);

if (!$idEvent || $idEvent <= 0) {
    echo json_encode([
        "status" => "error",
        "message" => "ID event tidak valid."
    ]);
    exit;
}

// Ambil nama gambar event
$queryGambar = mysqli_prepare(
    $conn,
    "SELECT gambar FROM event WHERE idEvent = ?"
);

mysqli_stmt_bind_param($queryGambar, "i", $idEvent);
mysqli_stmt_execute($queryGambar);

$result = mysqli_stmt_get_result($queryGambar);
$data = mysqli_fetch_assoc($result);

if (!$data) {
    echo json_encode([
        "status" => "error",
        "message" => "Event tidak ditemukan."
    ]);
    exit;
}

mysqli_begin_transaction($conn);

try {
    // Hapus event beserta pendaftaran terkait melalui CASCADE
    $queryHapus = mysqli_prepare(
        $conn,
        "DELETE FROM event WHERE idEvent = ?"
    );

    mysqli_stmt_bind_param($queryHapus, "i", $idEvent);

    if (!mysqli_stmt_execute($queryHapus)) {
        throw new Exception("Gagal menghapus data event.");
    }

    mysqli_commit($conn);

    // Hapus gambar setelah transaksi database berhasil
    if (!empty($data["gambar"])) {
        $namaGambar = basename($data["gambar"]);
        $lokasiGambar = __DIR__ . "/../public/uploads/" . $namaGambar;

        if (is_file($lokasiGambar)) {
            unlink($lokasiGambar);
        }
    }

    echo json_encode([
        "status" => "success",
        "message" => "Event berhasil dihapus."
    ]);

} catch (Exception $e) {
    mysqli_rollback($conn);

    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}

mysqli_close($conn);
?>
