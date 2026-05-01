<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

session_start();

$host = "localhost";
$db = "spotify_clone";
$user = "root";
$pass = ""; 

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    var_dump($_POST);
    $username = $_POST['username'];
    $password = $_POST['password'];

    if ($username && $password) {
        // Prepare to get user id and hashed password
        $stmt = $conn->prepare("SELECT id, password FROM users WHERE username = ?");
        $stmt->bind_param("s", $username);
        $stmt->execute();
        $stmt->store_result();

        if ($stmt->num_rows > 0) {
            $stmt->bind_result($userId, $hashedPassword);
            $stmt->fetch();

            if (password_verify($password, $hashedPassword)) {

                // Redirect to main PHP page where session can be accessed
                header("Location:index.html");
                exit();
            } else {
                echo "Invalid password.";
            }
        } else {
            echo "No user found.";
        }
        $stmt->close();
    } else {
        echo "Username and password are required.";
    }
}

$conn->close();
?>
<script>
    // Pass PHP session variable into JavaScript
    window.userId = <?= json_encode($_SESSION['user_id'] ?? 0); ?>;
</script>