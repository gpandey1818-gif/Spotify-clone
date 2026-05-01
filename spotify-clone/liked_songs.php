<?php
session_start(); // Make sure session is active

$conn = new mysqli("localhost", "root", "", "spotify-clone");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['songname']) && isset($data['user_id'])) {
    $songname = $conn->real_escape_string($data['songname']);
    $user_id = intval($data['user_id']);

    $check = $conn->query("SELECT * FROM liked_songs WHERE songname = '$songname' AND user_id = $user_id");

    if ($check->num_rows == 0) {
        $sql = "INSERT INTO liked_songs (user_id, songname) VALUES ($user_id, '$songname')";
        if ($conn->query($sql) === TRUE) {
            echo "Liked";
        } else {
            echo "Error: " . $conn->error;
        }
    } else {
        echo "Already liked";
    }
} else {
    echo "Missing songname or user_id";
}

$conn->close();
?>
