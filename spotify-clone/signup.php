<?php
session_start();

$host = 'localhost';
$db = 'spotify_clone';
$user = 'root';
$pass = '';

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = filter_var(trim($_POST['username']), FILTER_SANITIZE_STRING);
    $password = $_POST['password'];

    if (empty($username) || empty($password)) {
        echo "<script>alert('Username and password are required.'); window.location.href='signup.html';</script>";
        exit();
    }

    if (strlen($password) < 8) {
        echo "<script>alert('Password must be at least 8 characters long.'); window.location.href='signup.html';</script>";
        exit();
    }

    // Check if user exists
    $checkStmt = $conn->prepare("SELECT id FROM users WHERE username = ?");
    $checkStmt->bind_param("s", $username);
    $checkStmt->execute();
    $checkStmt->store_result();

    if ($checkStmt->num_rows > 0) {
        $checkStmt->close();
        echo "<script>alert('Username already exists! Please log in.'); window.location.href='login.html';</script>";
        exit();
    }
    $checkStmt->close();

    // Register new user
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $conn->prepare("INSERT INTO users (username, password) VALUES (?, ?)");
    $stmt->bind_param("ss", $username, $hashedPassword);

    if ($stmt->execute()) {
        $_SESSION['user_id'] = $stmt->insert_id; // auto-login
        $_SESSION['username'] = $username;
        echo "<script>alert('Signup successful! Welcome, $username'); window.location.href='login.html';</script>";
        exit();
    } else {
        echo "<script>alert('Error during signup.'); window.location.href='signup.html';</script>";
    }

    $stmt->close();
}

$conn->close();
?>
