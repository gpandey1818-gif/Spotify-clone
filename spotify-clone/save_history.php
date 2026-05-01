<?php
session_start();
include 'db_connect.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["error" => "User not logged in"]);
    exit;
}

$user_id = $_SESSION['user_id'];
$songname = $_POST['songname'] ?? '';

if (empty($songname)) {
    echo json_encode(["error" => "No song name provided"]);
    exit;
}

$stmt = $conn->prepare("INSERT INTO playback_history (user_id, songname, played_at) VALUES (?, ?, NOW())");
$stmt->bind_param("is", $user_id, $songname);

if ($stmt->execute()) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["error" => "DB error", "details" => $stmt->error]);
}
$stmt->close();
$conn->close();
?>
