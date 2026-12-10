
<?php
require_once "koneksi.php";

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Nonaktifkan exception otomatis MySQLi
mysqli_report(MYSQLI_REPORT_OFF);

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

$nama = trim($_POST["nama"] ?? "");
$email = trim($_POST["email"] ?? "");
$password = $_POST["password"] ?? "";

if ($nama === "" || $email === "" || $password === "") {
    echo json_encode([
        "status" => "error",
        "message" => "Semua data wajib diisi."
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        "status" => "error",
        "message" => "Format email tidak valid."
    ]);
    exit;
}

$passwordHash = password_hash($password, PASSWORD_DEFAULT);
$role = "Peserta";

$query = mysqli_prepare(
    $conn,
    "INSERT INTO pengguna (nama, email, password, role)
     VALUES (?, ?, ?, ?)"
);

if (!$query) {
    echo json_encode([
        "status" => "error",
        "message" => "Gagal menyiapkan proses registrasi."
    ]);
    exit;
}

mysqli_stmt_bind_param(
    $query,
    "ssss",
    $nama,
    $email,
    $passwordHash,
    $role
);

if (mysqli_stmt_execute($query)) {
    echo json_encode([
        "status" => "success",
        "message" => "Akun berhasil dibuat."
    ]);
} else {
    if (mysqli_stmt_errno($query) === 1062) {
        echo json_encode([
            "status" => "error",
            "message" => "Email sudah terdaftar."
        ]);
    } else {
        echo json_encode([
            "status" => "error",
            "message" => "Gagal membuat akun."
        ]);
    }
}

mysqli_stmt_close($query);
mysqli_close($conn);
?>
