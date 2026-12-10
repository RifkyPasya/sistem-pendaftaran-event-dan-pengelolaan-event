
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

// Mengambil data dari form
$namaEvent = $_POST["namaEvent"];
$deskripsi = $_POST["deskripsi"];
$tanggalEvent = $_POST["tanggalEvent"];
$lokasi = $_POST["lokasi"];
$kuota = (int) $_POST["kuota"];
$namaPenyelenggara = $_POST["namaPenyelenggara"];
$kontakPenyelenggara = $_POST["kontakPenyelenggara"];
$emailPenyelenggara = $_POST["emailPenyelenggara"];

// Mengambil file gambar
$gambar = $_FILES["gambar"];

$namaFile = $gambar["name"];
$tmpFile = $gambar["tmp_name"];

$ekstensi = strtolower(pathinfo($namaFile, PATHINFO_EXTENSION));
$ekstensiValid = ["jpg", "jpeg", "png", "webp"];

if (!in_array($ekstensi, $ekstensiValid)) {
    echo json_encode([
        "status" => "error",
        "message" => "Format gambar harus JPG, JPEG, PNG, atau WEBP."
    ]);
    exit;
}

// Membuat nama file unik
$namaBaru = uniqid() . "." . $ekstensi;

// Lokasi penyimpanan gambar
$folderUpload = __DIR__ . "/../public/uploads/";
$lokasiGambar = $folderUpload . $namaBaru;

// Memindahkan gambar ke folder uploads
if (move_uploaded_file($tmpFile, $lokasiGambar)) {

    // Menyimpan data event ke database
    $query = mysqli_prepare($conn, "
        INSERT INTO event (
            namaEvent,
            deskripsi,
            tanggalEvent,
            lokasi,
            kuota,
            gambar,
            namaPenyelenggara,
            kontakPenyelenggara,
            emailPenyelenggara
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");

    mysqli_stmt_bind_param(
        $query,
        "ssssissss",
        $namaEvent,
        $deskripsi,
        $tanggalEvent,
        $lokasi,
        $kuota,
        $namaBaru,
        $namaPenyelenggara,
        $kontakPenyelenggara,
        $emailPenyelenggara
    );

    if (mysqli_stmt_execute($query)) {
        echo json_encode([
            "status" => "success",
            "message" => "Event berhasil ditambahkan."
        ]);
    } else {
        unlink($lokasiGambar);

        echo json_encode([
            "status" => "error",
            "message" => "Gagal menyimpan event."
        ]);
    }

} else {
    echo json_encode([
        "status" => "error",
        "message" => "Gagal mengunggah gambar."
    ]);
}
?>
