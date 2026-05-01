
console.log("Welcome to my Spotify clone");

    // Your existing event listeners here
    document.getElementById('closeRecommendations').addEventListener('click', () => {
        document.getElementById('recommendationsSection').style.display = 'none';
    });

    document.getElementById('openRecommendations').addEventListener('click', () => {
        document.getElementById('recommendationsSection').style.display = 'block';
    });

    // Add event listener for opening recommendations
    document.getElementById('openRecommendations').addEventListener('click', () => {
        const recommendationsSection = document.getElementById('recommendationsSection');
        recommendationsSection.style.display = 'block'; // Show the recommendations section
    });


// Initialize the Variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let localPlayer = document.getElementById("localPlayer") || new Audio();
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));

let isLocalPlaying = false;
let isInternalPlaying = false;
let isExternalPlaying = false;
let externalAudioElement = null;

let songs = [
  { songName: "Shape Of You" ,artist: "Ed Sheeran", filePath: "songs/1.mp3", coverPath: "cover/1.jpeg", tags: ["pop", "dance", "top"] },
  { songName: "Finding Her",artist:"kushagra", filePath: "songs/2.mp3", coverPath: "cover/2.jpeg", tags: ["relaxing", "calm"] },
  { songName: "Believer" ,artist: "Imagine Dragons", filePath: "songs/3.mp3", coverPath: "cover/3.jpg", tags: ["rock", "energetic", "top"] },
  { songName: "Jhol ",artist:"Coke Studio", filePath: "songs/4.mp3", coverPath: "cover/4.jpg", tags: ["relaxing", "folk"] },
  { songName: "Baby ",artist:"Justin Bieber", filePath: "songs/5.mp3", coverPath: "cover/5.jpg", tags: ["pop", "chill"] },
  { songName: "Unstoppable ",artist:"Sia", filePath: "songs/6.mp3", coverPath: "cover/6.jpg", tags: ["motivation", "energetic", "top"] },
  { songName: "Sigma Boy",artist:"Betsy & Maria",filePath: "songs/7.mp3", coverPath: "cover/7.jpg", tags: ["chill", "lofi"] },
];


const genreSongs = [
    { title: "Shape Of You", genre: "Pop" },
    { title: "Finding Her", genre: "Pop" },
    { title: "Believer", genre: "Rock" },
    { title: "Jhol", genre: "Folk" },
    { title: "Baby", genre: "Pop" },
    { title: "Unstoppable", genre: "Pop" },
    { title: "Sigma Boy", genre: "Hip-Hop" },
];

function recommendSongs(selectedGenre) {
    console.log("Selected Genre:", selectedGenre);
    const recommended = genreSongs.filter(song => song.genre === selectedGenre);
    console.log("Recommended Songs:", recommended);
    return recommended;
}

function displayRecommendations(recommendedSongs) {
    const container = document.getElementById('recommendedSongsContainer');
    container.innerHTML = ''; // Clear previous recommendations

    recommendedSongs.forEach(song => {
        const songItem = document.createElement('div');
        songItem.className = 'recommendedSongItem';
        songItem.innerHTML = `<span class="songName">${song.title}</span>`;

        // on click listener to play song
        songItem.addEventListener('click', () => {
            const matchedSong = songs.find(s => s.songName.toLowerCase().includes(song.title.toLowerCase()));
            if (matchedSong) {
                const songIndex = songs.indexOf(matchedSong);
                playSongFromIndex(songIndex);
            } else {
                alert("Song not found in local library.");
            }
        });

        container.appendChild(songItem);
    });
}
// =======================================================================================================
// for history
function saveHistory(songName) {
    fetch('save_history.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: 'songname=' + encodeURIComponent(songName)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            console.log("History saved");
        } else {
            console.error("History error:", data.error);
        }
    })
    .catch(error => console.error('Fetch error:', error));
}

function playSong(songName) {
    currentSongName = songName;
    saveHistory(songName); 


function updateRecommendations() {
    const selectedGenre = document.getElementById('genreSelect').value;
    const recommendedSongs = recommendSongs(selectedGenre);
    displayRecommendations(recommendedSongs);
}
// Add event listener for closing recommendations
document.getElementById('closeRecommendations').addEventListener('click', () => {
    const recommendationsSection = document.getElementById('recommendationsSection');
    recommendationsSection.style.display = 'none'; // Hide the recommendations section
});

// Populate song items
songItems.forEach((element, i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// Master Play Button
masterPlay.addEventListener('click', () => {
    if (isLocalPlaying) {
        togglePlayPause(localPlayer);
    } else if (isInternalPlaying) {
        togglePlayPause(audioElement);
    } else if (isExternalPlaying) {
        togglePlayPause(externalAudioElement);
    }
});

function togglePlayPause(player) {
    if (player.paused) {
        player.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
    } else {
        player.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
}
// play song direct from recommondation......
function playSongFromIndex(index) {
    if (!localPlayer.paused) localPlayer.pause();
    if (externalAudioElement && !externalAudioElement.paused) externalAudioElement.pause();

    songIndex = index;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();


    isInternalPlaying = true;
    isLocalPlaying = false;
    isExternalPlaying = false;

    gif.style.opacity = 1;
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
}

audioElement.addEventListener('timeupdate', () => {
    if (isInternalPlaying) {
        const progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
        myProgressBar.value = progress;
    }
});

localPlayer.addEventListener('timeupdate', () => {
    if (isLocalPlaying) {
        const progress = parseInt((localPlayer.currentTime / localPlayer.duration) * 100);
        myProgressBar.value = progress;
    }
});

myProgressBar.addEventListener('change', () => {
    if (isLocalPlaying) {
        localPlayer.currentTime = myProgressBar.value * localPlayer.duration / 100;
    } else if (isInternalPlaying) {
        audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
    } else if (isExternalPlaying) {
        externalAudioElement.currentTime = myProgressBar.value * externalAudioElement.duration / 100;
    }
});

localPlayer.addEventListener("ended", () => {
    isLocalPlaying = false;
    masterPlay.classList.remove("fa-pause-circle");
    masterPlay.classList.add("fa-play-circle");
    gif.style.opacity = 0;
});

const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    });
};

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = `songs/${songIndex + 1}.mp3`;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;

        if (!localPlayer.paused) localPlayer.pause();
        if (externalAudioElement && !externalAudioElement.paused) externalAudioElement.pause();

        audioElement.play();
        isInternalPlaying = true;
        isLocalPlaying = false;
        isExternalPlaying = false;
        gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    });
});


document.getElementById('next').addEventListener('click', () => {
    songIndex = (songIndex + 1) % songs.length;
    if (!localPlayer.paused) localPlayer.pause();
    if (externalAudioElement && !externalAudioElement.paused) externalAudioElement.pause();

    audioElement.src = `songs/${songIndex + 1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    isInternalPlaying = true;
    isLocalPlaying = false;
    isExternalPlaying = false;
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
});


document.getElementById('previous').addEventListener('click', () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    if (!localPlayer.paused) localPlayer.pause();
    if (externalAudioElement && !externalAudioElement.paused) externalAudioElement.pause();

    audioElement.src = `songs/${songIndex + 1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    isInternalPlaying = true;
    isLocalPlaying = false;
    isExternalPlaying = false;
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
});


function playSelectedSong() {
    const fileInput = document.getElementById('fileInput');
    const file = fileInput.files[0];
    if (!file) return alert('Please select a song file first.');

    // Pause all other players
    if (!audioElement.paused) audioElement.pause();
    if (!localPlayer.paused) localPlayer.pause();
    if (externalAudioElement) {
        externalAudioElement.pause();
        URL.revokeObjectURL(externalAudioElement.src);
    }

    const fileUrl = URL.createObjectURL(file);
    externalAudioElement = new Audio(fileUrl);
    isExternalPlaying = true;
    isLocalPlaying = false;
    isInternalPlaying = false;

    // Extract and display file name
    const fileName = file.name.replace(/\.[^/.]+$/, "");
    masterSongName.innerText = fileName;

    externalAudioElement.play().then(() => {
        masterPlay.classList.remove('fa-play-circle');
        // To make a history to be saved........
        logToHistory(fileName);
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;

        externalAudioElement.addEventListener('timeupdate', () => {
            const progress = parseInt((externalAudioElement.currentTime / externalAudioElement.duration) * 100);
            myProgressBar.value = progress;
        });

        externalAudioElement.addEventListener('ended', () => {
            isExternalPlaying = false;
            masterPlay.classList.remove('fa-pause-circle');
            masterPlay.classList.add('fa-play-circle');
            gif.style.opacity = 0;
        });
    }).catch((error) => {
        console.error("Playback failed:", error);
        alert("Playback failed. Please ensure this was triggered by a user click.");
    });
}
        // YouTube API Integration
        const API_KEY = "AIzaSyBSg28YP-tLmgCH7qHW_LRDuwlWau54dFQ";
        
        // Initialize when page loads
        document.addEventListener('DOMContentLoaded', function() {
            // Connect the YouTube search button
            document.getElementById('youtubeSearchBtn').addEventListener('click', searchYouTube);
            
            // Allow Enter key in search input
            document.getElementById('searchInput').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    searchYouTube();
                }
            });
        });
        
        async function searchYouTube() {
            const query = document.getElementById("searchInput").value.trim();
            if (!query) {
                alert("Please enter a song name to search.");
                return;
            }
            
            try {
                // Show loading state
                const playerContainer = document.getElementById("playerContainer");
                playerContainer.style.display = "block";
                document.getElementById("youtubePlayer").src = "";
                document.getElementById("videoTitle").textContent = "Searching...";
                
                // Search YouTube
                const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&videoEmbeddable=true&key=${API_KEY}&maxResults=1`;
                
                const response = await fetch(searchUrl);
                
                if (!response.ok) {
                    throw new Error(`YouTube API request failed: ${response.status}`);
                }
                
                const data = await response.json();
                console.log("YouTube API response:", data); // For debugging
                
                if (data.items && data.items.length > 0) {
                    const videoId = data.items[0].id.videoId;
                    const videoTitle = data.items[0].snippet.title;
                    const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
                    
                    // Update player
                    const player = document.getElementById("youtubePlayer");
                    player.src = embedUrl;
                    document.getElementById("videoTitle").textContent = videoTitle;
                    
                    // Add to history (if you have this function)
                    if (typeof logToHistory === 'function') {
                        logToHistory(`YouTube: ${videoTitle}`);
                    }
                } else {
                    playerContainer.style.display = "none";
                    alert("No videos found for your search.");
                }
            } catch (error) {
                console.error("YouTube search failed:", error);
                document.getElementById("playerContainer").style.display = "none";
                alert("Failed to search YouTube. Please check console for details.");
            }
        }
        
        function closePlayer() {
            const player = document.getElementById("youtubePlayer");
            player.src = ""; // Stop the video
            document.getElementById("playerContainer").style.display = "none";
        }
// ===========================================================================================================================
// for adding song to library........................................
function addToLibrary(title, cover) {
    const song = { title: title, cover: cover };
    let library = JSON.parse(localStorage.getItem('userLibrary')) || [];

    // Check for duplicates
    if (!library.some(s => s.title === title)) {
        library.push(song);
        localStorage.setItem('userLibrary', JSON.stringify(library));
        alert(`${title} added to your library!`);
    } else {
        alert(`${title} is already in your library.`);
    }
}


// ===========================================================================================================================

document.querySelectorAll('.btn1').forEach(button => {
  button.addEventListener('click', () => {
    const title = button.dataset.title;
    const artist = button.dataset.artist;
    const url = button.dataset.url;

    console.log("Sending to backend:", { title, artist, url });

    fetch('liked_songs.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, artist, url })
    })
    .then(res => res.json())
    .then(data => {
      alert(data.message || data.error);
    })
    .catch(err => {
      console.error(err);
      alert('Request failed');
    });
  });
});


// to display library song.............................................................
function loadLibrarySongs() {
    fetch('get_library_songs.php') // Sends GET request
        .then(res => res.json())   // Expects JSON response
        .then(songs => {
            const container = document.getElementById('library-songs-list');
            container.innerHTML = '';

            if (songs.length === 0) {
                container.innerHTML = '<p>No songs in your library.</p>';
                return;
            }

            songs.forEach(song => {
                const songDiv = document.createElement('div');
                songDiv.innerHTML = `
                    <p><strong>${song.song_title}</strong> by ${song.artist_name || "Unknown Artist"}</p>
             `;
                container.appendChild(songDiv);
            });
        });
}

// Run on page load
window.onload = loadLibrarySongs;

// ===========================================================================================================================
 document.addEventListener('DOMContentLoaded', () => {
  const likeButton = document.getElementById('likeButtonBottom');

  // Global currentSong object
  function playSong(title, artist, url) {
  const audio = new Audio(url);
  audio.play();

  setCurrentSong({
  title: "$title",
  artist: "$artist",
 url: "$url"
});


  document.getElementById('masterSongName').textContent = `${title} - ${artist}`;
}

  // Utility function for song ID (not strictly needed if using url)
  function getSongId(song) {
    return song.url || (song.title + '||' + song.artist);
  }

  
  
  // Function to update the current song info (call this from outside)
  function setCurrentSong(song) {
    currentSong = song;
    const songLabel = document.getElementById('masterSongName');
    songLabel.textContent = song.title ? `${song.title} - ${song.artist}` : 'No song playing';
    updateLikeButton();
  }

  // Attach event listener once
  likeButton.addEventListener('click', toggleLike);

  // Make setCurrentSong accessible globally
  window.setCurrentSong = setCurrentSong;
});

// ===========================================================================================================================

function loadLikedSongs() {
    fetch("get_liked_songs.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: currentUsername })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === "success") {
            const container = document.getElementById("liked-songs-list");
            container.innerHTML = "";

            if (data.liked_songs.length === 0) {
                container.innerHTML = "<p>No liked songs yet.</p>";
                return;
            }

            data.liked_songs.forEach(song => {
                const div = document.createElement("div");
                div.className = "liked-song-item";
                div.innerHTML = `
                    <strong>${song.song_name}</strong>
                    <small>Liked at: ${new Date(song.liked_at).toLocaleString()}</small>
                `;
                container.appendChild(div);
            });
        } else {
            alert("Failed to load liked songs");
        }
    });
}
// ==========================================================================================================================
// This should be called whenever a song starts playing
function playSong(songName) {
    currentSongName = songName;
    console.log("Now Playing:", currentSongName);
}

// Like button click event
document.getElementById('like-button').addEventListener('click', () => {
    if (!currentSongName || !userId) {
        console.log("Missing song name or user ID");
        return;
    }

    fetch('liked_songs.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            songname: currentSongName,
            user_id: userId
        })
    })
    .then(res => res.text())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error));
});

// ========================================================================================================

let currentSongName = ""; // Will be set dynamically when a song plays

// Get user ID from PHP (injected into the page)
let userId = window.userId || 0; // `userId` should be injected by PHP

const likeButton = document.getElementById("like-button");

// Call this when a song is played
function playSong(songName) {
    currentSongName = songName;
    console.log("Now playing:", currentSongName);
    checkIfLiked(currentSongName); // Check liked status
}

// Check if current song is already liked
function checkIfLiked(songName) {
    fetch('get_liked_songs.php')
        .then(res => res.json())
        .then(likedSongs => {
            if (Array.isArray(likedSongs) && likedSongs.includes(songName)) {
                likeButton.classList.add("liked");
            } else {
                likeButton.classList.remove("liked");
            }
        })
        .catch(err => console.error("Error checking liked songs:", err));
}

// Like button click event
likeButton.addEventListener('click', () => {
    if (!currentSongName || !userId) {
        alert("No song is playing or user not logged in.");
        return;
    }

    fetch('liked_songs.php', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            songname: currentSongName,
            user_id: userId
        })
    })
    .then(res => res.text())
    .then(msg => {
        console.log(msg);
        if (msg === "Liked" || msg === "Already liked") {
            likeButton.classList.add("liked");
        }
    })
    .catch(err => console.error("Like request error:", err));
});
// ===============================================================================================
document.addEventListener('DOMContentLoaded', function() {
let currentSongName = ""; // Set dynamically
let userId = window.userId || 0;

const likeButton = document.getElementById("like-button");
const heartIcon = document.getElementById("heart-icon");

// Call this function when a song plays
function playSong(songName) {
    currentSongName = songName;
    checkIfLiked(songName);
}

// Check if song is already liked
function checkIfLiked(songName) {
    fetch("get_liked_songs.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId })
    })
    .then(res => res.json())
    .then(data => {
        const liked = Array.isArray(data.liked_songs) && data.liked_songs.includes(songName);
        if (liked) {
            likeButton.classList.add("liked");
            heartIcon.classList.remove("fa-regular");
            heartIcon.classList.add("fa-solid");
        } else {
            likeButton.classList.remove("liked");
            heartIcon.classList.remove("fa-solid");
            heartIcon.classList.add("fa-regular");
        }
    });
}

// Toggle like on button click
likeButton.addEventListener("click", () => {
    if (!currentSongName || !userId) {
        alert("No song is playing or user not logged in.");
        return;
    }

    fetch("liked_songs.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ songname: currentSongName, user_id: userId })
    })
    .then(res => res.text())
    .then(msg => {
        if (msg === "Liked" || msg === "Already liked") {
            likeButton.classList.add("liked");
            heartIcon.classList.remove("fa-regular");
            heartIcon.classList.add("fa-solid");
        } else {
            likeButton.classList.remove("liked");
            heartIcon.classList.remove("fa-solid");
            heartIcon.classList.add("fa-regular");
        }
    });
});
});
}
