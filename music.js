// music.js - Background music manager for cross-page sync

const AUDIO_SRC = 'music.mp3';

// Initialize audio element
let audio = document.getElementById('bg-music');
if (!audio) {
    audio = document.createElement('audio');
    audio.id = 'bg-music';
    audio.src = AUDIO_SRC;
    audio.loop = true;
    audio.style.display = 'none';
    document.body.appendChild(audio);
}

// Track current time and play state in localStorage
function startTracking() {
    audio.addEventListener('timeupdate', () => {
        if (!audio.paused) {
            localStorage.setItem('musicCurrentTime', audio.currentTime.toString());
        }
    });

    audio.addEventListener('play', () => {
        localStorage.setItem('musicPlaying', 'true');
    });

    audio.addEventListener('pause', () => {
        localStorage.setItem('musicPlaying', 'false');
    });
}

// Function to play audio from last saved position
function playMusic() {
    const savedTime = localStorage.getItem('musicCurrentTime');
    if (savedTime) {
        audio.currentTime = parseFloat(savedTime);
    }

    audio.play().then(() => {
        localStorage.setItem('musicPlaying', 'true');
    }).catch(err => {
        console.log("Autoplay prevented, waiting for user interaction:", err);
        // Setup user interaction listener to start/resume audio
        const resumeAudio = () => {
            audio.play().then(() => {
                localStorage.setItem('musicPlaying', 'true');
                document.removeEventListener('click', resumeAudio);
                document.removeEventListener('touchstart', resumeAudio);
            }).catch(e => console.log("Failed to play audio after interaction:", e));
        };
        document.addEventListener('click', resumeAudio);
        document.addEventListener('touchstart', resumeAudio);
    });
}

// Check play state and start if enabled
const isPlaying = localStorage.getItem('musicPlaying');
const isStarted = localStorage.getItem('musicStarted');

if (isPlaying === 'true' || isStarted === 'true') {
    playMusic();
}

startTracking();

// Global handler to trigger music play
window.startMusic = function() {
    localStorage.setItem('musicStarted', 'true');
    localStorage.setItem('musicPlaying', 'true');
    playMusic();
};
