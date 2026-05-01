<?php
session_start();

if (!isset($_SESSION['user_id'])) {
    header("Location: login.php");
    exit();
}
$user_Id = $_SESSION['user_id'];
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Spotify Clone - Home</title>
  <link rel="stylesheet" href="style.css">
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 0;
      background-color: #f5f5f5;
    }

    nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #1db954;
      padding: 10px 20px;
    }

    .logo {
      font-size: 20px;
      font-weight: bold;
      color: white;
    }

    .nav-links {
      list-style: none;
      display: flex;
      gap: 15px;
      margin: 0;
      padding: 0;
    }

    .nav-links li a {
      color: white;
      text-decoration: none;
      font-weight: bold;
    }

    main {
      padding: 20px;
      text-align: center;
    }

    .center-logo {
      margin: 30px auto;
      display: block;
      width: 150px;
      height: auto;
    }

    #mic-btn {
      background-color: #1db954;
      color: white;
      border: none;
      border-radius: 50%;
      width: 60px;
      height: 60px;
      font-size: 24px;
      cursor: pointer;
      margin-top: 30px;
    }

    #status {
      margin-top: 10px;
      font-size: 16px;
      color: gray;
    }
  </style>
</head>
<body>
  <nav>
    <div class="logo">Spotify Clone</div>
    <ul class="nav-links">
      <li><a href="index.html">Home</a></li>
      <li><a href="mini.html">Playlists</a></li>
      <li><a href="about.html">About</a></li>
    </ul>
  </nav>

  <main>
    <input type="hidden" id="currentUserId" value="<?php echo $userId; ?>">
     <!-- <form action="index.php" method="POST"></form> -->
    <img src="logo.png" alt="Spotify Clone Logo" class="center-logo">
    <h1>Welcome to the Spotify Clone</h1>
    <p>Click on "Playlists" in the navbar or use the mic below.</p>

    <button id="mic-btn">🎤</button>
    <div id="status">Press the mic and speak a command.</div>
     <a href="chatbot.html" class="chatbot-button">💬 Music Assistant</a>
  </main>

  <script>
    const micBtn = document.getElementById('mic-btn');
    const statusDiv = document.getElementById('status');

    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-US'; 
    recognition.interimResults = false;

    micBtn.onclick = () => {
      recognition.start();
      statusDiv.textContent = "Listening...";
    };

    recognition.onresult = function(event) {
  const command = event.results[0][0].transcript.trim().toLowerCase(); 
  console.log("Heard command:", command);
  statusDiv.textContent = `You said: "${command}"`;

  if (command.includes("playlist")) {
    window.location.href = "mini.html";
  } else if (command.includes("home")) {
    window.location.href = "index.html";
  } else if (command.includes("about")) {
    window.location.href = "about.html";
  } else {
    statusDiv.textContent += " (command not recognized)";
  }
};
    recognition.onerror = function() {
      statusDiv.textContent = "Voice recognition error. Try again!";
    };

  </script>
</body>
</html>
