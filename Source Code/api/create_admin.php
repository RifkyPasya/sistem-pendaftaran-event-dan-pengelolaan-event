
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
$role = "Admin";

$query = mysqli_prepare(
    $conn,
    "INSERT INTO pengguna (nama, email, password, role)
     VALUES (?, ?, ?, ?)"
);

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
        "message" => "Akun Admin berhasil dibuat."
    ]);
} else {
    if (mysqli_errno($conn) === 1062) {
        echo json_encode([
            "status" => "error",
            "message" => "Email sudah terdaftar."
        ]);
    } else {
        echo json_encode([
            "status" => "error",
            "message" => "Gagal membuat akun Admin."
        ]);
    }
}

mysqli_stmt_close($query);
mysqli_close($conn);
?>
