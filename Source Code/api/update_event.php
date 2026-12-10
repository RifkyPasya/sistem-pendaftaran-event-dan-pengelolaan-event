
<?php
require_once "koneksi.php";

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode([
        "status" => "error",
        "message" => "Metode request tidak valid."
    ]);
    exit;
}

$idEvent = $_POST["idEvent"] ?? "";
$namaEvent = $_POST["namaEvent"] ?? "";
$deskripsi = $_POST["deskripsi"] ?? "";
$tanggalEvent = $_POST["tanggalEvent"] ?? "";
$lokasi = $_POST["lokasi"] ?? "";
$kuota = (int) ($_POST["kuota"] ?? 0);
$namaPenyelenggara = $_POST["namaPenyelenggara"] ?? "";
$kontakPenyelenggara = $_POST["kontakPenyelenggara"] ?? "";
$emailPenyelenggara = $_POST["emailPenyelenggara"] ?? "";

if (
    empty($idEvent) ||
    empty($namaEvent) ||
    empty($deskripsi) ||
    empty($tanggalEvent) ||
    empty($lokasi) ||
    $kuota < 1 ||
    empty($namaPenyelenggara) ||
    empty($kontakPenyelenggara) ||
    empty($emailPenyelenggara)
) {
    echo json_encode([
        "status" => "error",
        "message" => "Semua data wajib diisi."
    ]);
    exit;
}

// Mengambil gambar lama dari database
$queryLama = mysqli_prepare(
    $conn,
    "SELECT gambar FROM event WHERE idEvent = ?"
);

mysqli_stmt_bind_param($queryLama, "i", $idEvent);
mysqli_stmt_execute($queryLama);

$resultLama = mysqli_stmt_get_result($queryLama);
$dataLama = mysqli_fetch_assoc($resultLama);

if (!$dataLama) {
    echo json_encode([
        "status" => "error",
        "message" => "Event tidak ditemukan."
    ]);
    exit;
}

$namaFile = $dataLama["gambar"];

// Memeriksa apakah admin memilih gambar baru
if (isset($_FILES["gambar"]) && $_FILES["gambar"]["error"] !== UPLOAD_ERR_NO_FILE) {

    $gambar = $_FILES["gambar"];

    if ($gambar["error"] !== UPLOAD_ERR_OK) {
        echo json_encode([
            "status" => "error",
            "message" => "Gagal mengunggah gambar."
        ]);
        exit;
    }

    $ekstensi = strtolower(
        pathinfo($gambar["name"], PATHINFO_EXTENSION)
    );

    $ekstensiValid = ["jpg", "jpeg", "png", "webp"];

    if (!in_array($ekstensi, $ekstensiValid)) {
        echo json_encode([
            "status" => "error",
            "message" => "Format gambar harus JPG, JPEG, PNG, atau WEBP."
        ]);
        exit;
    }

    $namaFile = uniqid() . "." . $ekstensi;

    $folderUpload = __DIR__ . "/../public/uploads/";
    $lokasiGambar = $folderUpload . $namaFile;

    if (!move_uploaded_file($gambar["tmp_name"], $lokasiGambar)) {
        echo json_encode([
            "status" => "error",
            "message" => "Gagal menyimpan gambar baru."
        ]);
        exit;
    }
}

// Memperbarui data event
$query = mysqli_prepare($conn, "
    UPDATE event SET
        namaEvent = ?,
        deskripsi = ?,
        tanggalEvent = ?,
        lokasi = ?,
        kuota = ?,
        gambar = ?,
        namaPenyelenggara = ?,
        kontakPenyelenggara = ?,
        emailPenyelenggara = ?
    WHERE idEvent = ?
");

mysqli_stmt_bind_param(
    $query,
    "ssssissssi",
    $namaEvent,
    $deskripsi,
    $tanggalEvent,
    $lokasi,
    $kuota,
    $namaFile,
    $namaPenyelenggara,
    $kontakPenyelenggara,
    $emailPenyelenggara,
    $idEvent
);

if (mysqli_stmt_execute($query)) {

    // Hapus gambar lama jika berhasil diganti
    if (
        isset($_FILES["gambar"]) &&
        $_FILES["gambar"]["error"] === UPLOAD_ERR_OK &&
        !empty($dataLama["gambar"])
    ) {
        $gambarLama = __DIR__ . "/../public/uploads/" . $dataLama["gambar"];

        if (file_exists($gambarLama)) {
            unlink($gambarLama);
        }
    }

    echo json_encode([
        "status" => "success",
        "message" => "Event berhasil diperbarui."
    ]);

} else {
    echo json_encode([
        "status" => "error",
        "message" => "Gagal memperbarui event."
    ]);
}
?>
