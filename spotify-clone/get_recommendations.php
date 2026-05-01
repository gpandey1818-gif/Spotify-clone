<?php
// Replace with your OpenAI API key
$apiKey = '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';

$data = json_decode(file_get_contents('php://input'), true);
$genre = $data['genre'] ?? 'pop';

$prompt = "Recommend 5 popular and recent $genre songs with artist names. List them in bullet points.";

// OpenAI API call
$ch = curl_init('https://api.openai.com/v1/chat/completions');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
  'Content-Type: application/json',
  'Authorization: Bearer ' . $apiKey,
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
  'model' => 'gpt-3.5-turbo',
  'messages' => [
    ['role' => 'user', 'content' => $prompt]
  ],
  'temperature' => 0.7,
]));

$response = curl_exec($ch);
curl_close($ch);

$result = json_decode($response, true);

// Parse response to extract bullet points
$reply = $result['choices'][0]['message']['content'];
$lines = preg_split("/\n|\r\n?/", $reply);
$recommendations = array_filter(array_map(function($line) {
  return trim(ltrim($line, "-*1234567890. "));
}, $lines));

echo json_encode(['recommendations' => array_values($recommendations)]);
?>
