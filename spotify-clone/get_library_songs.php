<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "spotify_clone"; 

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Database connection failed"]);
    exit();
}

$input = file_get_contents("php://input");
$data = json_decode($input, true);

if (!isset($data['username'])) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Username required"]);
    exit();
}

$username = $data['username'];

// Fetch liked songs
$stmt = $conn->prepare("SELECT song_name, liked_at FROM liked_songs WHERE username = ? ORDER BY liked_at DESC");
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

$songs = [];
while ($row = $result->fetch_assoc()) {
    $songs[] = $row;
}

echo json_encode(["status" => "success", "liked_songs" => $songs]);

$stmt->close();
$conn->close();
?>
