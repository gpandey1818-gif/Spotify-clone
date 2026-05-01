<?php
// Enable error reporting (for development)
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Get user message
$input = $_POST['message'] ?? '';
if (!$input) {
    echo "No input provided.";
    exit;
}

$apiKey = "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";

// Prepare request payload
$data = [
    "model" => "gpt-3.5-turbo",
    "messages" => [
        ["role" => "system", "content" => "You are a helpful assistant in a music app. Suggest songs, genres, or answer related questions."],
        ["role" => "user", "content" => $input]
    ],
    "temperature" => 0.7
];

// cURL setup
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, "https://api.openai.com/v1/chat/completions");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
curl_setopt($ch, CURLOPT_POST, 1);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer $apiKey"
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));

// Execute and capture response
$response = curl_exec($ch);

// Check for cURL errors
if (curl_errno($ch)) {
    echo "cURL Error: " . curl_error($ch);
    curl_close($ch);
    exit;
}

curl_close($ch);

// Log response for debugging (optional)
file_put_contents('log.txt', $response);

// Decode and extract reply
$result = json_decode($response, true);

if (isset($result['choices'][0]['message']['content'])) {
    echo trim($result['choices'][0]['message']['content']);
} else {
    echo "Failed to retrieve response from AI.";
}
$input = $_POST['message'] ?? '';

if (!$input) {
    echo "No message received.";
    exit;
}

// You can define how the bot replies here (custom or AI logic)
if (strtolower($input) === "history") {
    // Example response for 'history' command
    session_start();
    $user_id = $_SESSION['user_id'] ?? 0;

    include 'db_connect.php';
    $query = "SELECT songname, played_at FROM playback_history WHERE user_id = ?";
    $stmt = $conn->prepare($query);
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        $response = "Your playback history:<br>";
        while ($row = $result->fetch_assoc()) {
            $response .= "- " . htmlspecialchars($row['songname']) . " at " . $row['played_at'] . "<br>";
        }
    } else {
        $response = "No history found.";
    }

    echo $response;
} else {
    echo "You said: " . htmlspecialchars($input);
}

?>