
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

$email = trim($_POST["email"] ?? "");
$password = $_POST["password"] ?? "";

// Validasi input kosong
if ($email === "" || $password === "") {
    echo json_encode([
        "status" => "error",
        "message" => "Email dan password wajib diisi."
    ]);
    exit;
}

// Validasi format email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        "status" => "error",
        "message" => "Format email tidak valid."
    ]);
    exit;
}

// Mencari akun berdasarkan email
$query = mysqli_prepare(
    $conn,
    "SELECT idPengguna, nama, email, password, role
     FROM pengguna
     WHERE email = ?"
);

mysqli_stmt_bind_param($query, "s", $email);
mysqli_stmt_execute($query);

$result = mysqli_stmt_get_result($query);
$user = mysqli_fetch_assoc($result);

// Email tidak ditemukan
if (!$user) {
    echo json_encode([
        "status" => "error",
        "message" => "Email belum terdaftar atau akun tidak ditemukan."
    ]);
    exit;
}

// Password tidak sesuai
if (!password_verify($password, $user["password"])) {
    echo json_encode([
        "status" => "error",
        "message" => "Password salah."
    ]);
    exit;
}

// Login berhasil
unset($user["password"]);

echo json_encode([
    "status" => "success",
    "message" => "Login berhasil.",
    "user" => $user
]);

mysqli_stmt_close($query);
mysqli_close($conn);
?>
