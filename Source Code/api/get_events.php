
<?php
require_once "koneksi.php";

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");

$query = mysqli_query($conn, "
    SELECT
        e.*,
        COUNT(p.idPendaftaran) AS jumlahPeserta
    FROM event e
    LEFT JOIN pendaftaran p
        ON e.idEvent = p.idEvent
    GROUP BY e.idEvent
    ORDER BY e.idEvent DESC
");

if ($query) {
    $events = [];

    while ($row = mysqli_fetch_assoc($query)) {
        $events[] = $row;
    }

    echo json_encode($events);
} else {
    echo json_encode([
        "status" => "error",
        "message" => mysqli_error($conn)
    ]);
}
?>
