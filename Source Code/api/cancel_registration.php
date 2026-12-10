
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

$idPendaftaran = filter_input(
    INPUT_POST,
    "idPendaftaran",
    FILTER_VALIDATE_INT
);

$idPengguna = filter_input(
    INPUT_POST,
    "idPengguna",
    FILTER_VALIDATE_INT
);

if (!$idPendaftaran || !$idPengguna) {
    echo json_encode([
        "status" => "error",
        "message" => "Data pembatalan tidak valid."
    ]);
    exit;
}

$query = mysqli_prepare(
    $conn,
    "DELETE FROM pendaftaran
     WHERE idPendaftaran = ? AND idPengguna = ?"
);

mysqli_stmt_bind_param(
    $query,
    "ii",
    $idPendaftaran,
    $idPengguna
);

if (mysqli_stmt_execute($query)) {
    if (mysqli_stmt_affected_rows($query) > 0) {
        echo json_encode([
            "status" => "success",
            "message" => "Pendaftaran event berhasil dibatalkan."
        ]);
    } else {
        echo json_encode([
            "status" => "error",
            "message" => "Pendaftaran tidak ditemukan."
        ]);
    }
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Gagal membatalkan pendaftaran."
    ]);
}

mysqli_stmt_close($query);
mysqli_close($conn);
?>
