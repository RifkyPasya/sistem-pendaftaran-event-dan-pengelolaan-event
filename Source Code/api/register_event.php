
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

$idPengguna = (int) ($_POST["idPengguna"] ?? 0);
$idEvent = (int) ($_POST["idEvent"] ?? 0);
$nomorTelepon = trim($_POST["nomorTelepon"] ?? "");
$institusi = trim($_POST["institusi"] ?? "");

if (
    $idPengguna <= 0 ||
    $idEvent <= 0 ||
    $nomorTelepon === "" ||
    $institusi === ""
) {
    echo json_encode([
        "status" => "error",
        "message" => "Semua data wajib diisi."
    ]);
    exit;
}

mysqli_begin_transaction($conn);

try {
    // Pastikan pengguna adalah Peserta
    $userQuery = mysqli_prepare(
        $conn,
        "SELECT role FROM pengguna WHERE idPengguna = ?"
    );

    mysqli_stmt_bind_param($userQuery, "i", $idPengguna);
    mysqli_stmt_execute($userQuery);

    $userResult = mysqli_stmt_get_result($userQuery);
    $user = mysqli_fetch_assoc($userResult);

    if (!$user || $user["role"] !== "Peserta") {
        throw new Exception("Akun peserta tidak ditemukan.");
    }

    // Periksa event dan kunci baris selama transaksi
    $eventQuery = mysqli_prepare(
        $conn,
        "SELECT kuota FROM event WHERE idEvent = ? FOR UPDATE"
    );

    mysqli_stmt_bind_param($eventQuery, "i", $idEvent);
    mysqli_stmt_execute($eventQuery);

    $eventResult = mysqli_stmt_get_result($eventQuery);
    $event = mysqli_fetch_assoc($eventResult);

    if (!$event) {
        throw new Exception("Event tidak ditemukan.");
    }

    // Periksa apakah peserta sudah terdaftar
    $checkQuery = mysqli_prepare(
        $conn,
        "SELECT idPendaftaran
         FROM pendaftaran
         WHERE idPengguna = ? AND idEvent = ?"
    );

    mysqli_stmt_bind_param(
        $checkQuery,
        "ii",
        $idPengguna,
        $idEvent
    );

    mysqli_stmt_execute($checkQuery);

    $checkResult = mysqli_stmt_get_result($checkQuery);

    if (mysqli_num_rows($checkResult) > 0) {
        throw new Exception(
            "Kamu sudah terdaftar pada event ini. Silakan cek halaman My Events."
        );
    }

    // Periksa jumlah pendaftar
    $countQuery = mysqli_prepare(
        $conn,
        "SELECT COUNT(*) AS jumlah
         FROM pendaftaran
         WHERE idEvent = ?"
    );

    mysqli_stmt_bind_param($countQuery, "i", $idEvent);
    mysqli_stmt_execute($countQuery);

    $countResult = mysqli_stmt_get_result($countQuery);
    $countData = mysqli_fetch_assoc($countResult);

    if ((int) $countData["jumlah"] >= (int) $event["kuota"]) {
        throw new Exception("Maaf, kuota event sudah penuh.");
    }

    // Simpan pendaftaran
    $insertQuery = mysqli_prepare(
        $conn,
        "INSERT INTO pendaftaran
        (nomorTelepon, institusi, idPengguna, idEvent)
        VALUES (?, ?, ?, ?)"
    );

    mysqli_stmt_bind_param(
        $insertQuery,
        "ssii",
        $nomorTelepon,
        $institusi,
        $idPengguna,
        $idEvent
    );

    if (!mysqli_stmt_execute($insertQuery)) {
        if (mysqli_stmt_errno($insertQuery) === 1062) {
            throw new Exception(
                "Kamu sudah terdaftar pada event ini. Silakan cek halaman My Events."
            );
        }

        throw new Exception("Gagal menyimpan pendaftaran.");
    }

    mysqli_commit($conn);

    echo json_encode([
        "status" => "success",
        "message" => "Pendaftaran event berhasil."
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
