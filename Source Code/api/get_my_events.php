
<?php
require_once "koneksi.php";

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    exit;
}

$idPengguna = (int) ($_POST["idPengguna"] ?? 0);

if ($idPengguna <= 0) {
    echo json_encode([
        "status" => "error",
        "message" => "ID pengguna tidak valid."
    ]);
    exit;
}

$query = mysqli_prepare($conn, "
    SELECT
        p.idPendaftaran,
        p.tanggalPendaftaran,
        p.status,
        e.idEvent,
        e.namaEvent,
        e.tanggalEvent,
        e.lokasi,
        e.gambar
    FROM pendaftaran p
    INNER JOIN event e ON p.idEvent = e.idEvent
    WHERE p.idPengguna = ?
    ORDER BY p.tanggalPendaftaran DESC
");

mysqli_stmt_bind_param($query, "i", $idPengguna);
mysqli_stmt_execute($query);

$result = mysqli_stmt_get_result($query);

$events = [];

while ($row = mysqli_fetch_assoc($result)) {
    $events[] = $row;
}

echo json_encode($events);

mysqli_close($conn);
?>
