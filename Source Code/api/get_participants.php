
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
        "message" => "Metode request tidak diizinkan."
    ]);
    exit;
}

$idEvent = (int) ($_POST["idEvent"] ?? 0);

if ($idEvent <= 0) {
    echo json_encode([
        "status" => "error",
        "message" => "ID event tidak valid."
    ]);
    exit;
}

$query = mysqli_prepare(
    $conn,
    "SELECT
        p.idPendaftaran,
        u.nama,
        u.email,
        p.nomorTelepon,
        p.institusi
    FROM pendaftaran p
    JOIN pengguna u
        ON p.idPengguna = u.idPengguna
    WHERE p.idEvent = ?
    ORDER BY p.tanggalPendaftaran DESC"
);

mysqli_stmt_bind_param($query, "i", $idEvent);
mysqli_stmt_execute($query);

$result = mysqli_stmt_get_result($query);

$participants = [];

while ($row = mysqli_fetch_assoc($result)) {
    $participants[] = $row;
}

echo json_encode($participants);

mysqli_close($conn);
?>
