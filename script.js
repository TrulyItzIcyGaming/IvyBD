// Envelope interaction
const envelopeClosed = document.getElementById('envelopeClosed');
const letterOpen = document.getElementById('letterOpen');
const closeBtn = document.getElementById('closeBtn');

envelopeClosed.addEventListener('click', () => {
    envelopeClosed.style.display = 'none';
    letterOpen.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    letterOpen.style.display = 'none';
    envelopeClosed.style.display = 'block';
});

// Music Player
const audio = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const playIcon = document.querySelector('.play-icon');
const pauseIcon = document.querySelector('.pause-icon');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volumeSlider');

let isPlaying = false;

playBtn.addEventListener('click', () => {
    if (isPlaying) {
        audio.pause();
    } else {
        audio.play().catch(err => {
            alert('Please add song.mp3 to the directory to enable music playback.');
        });
    }
    isPlaying = !isPlaying;
    updatePlayIcon();
});

audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const progress = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = progress + '%';
        currentTimeEl.textContent = formatTime(audio.currentTime);
    }
});

audio.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener('ended', () => {
    isPlaying = false;
    updatePlayIcon();
    progressFill.style.width = '0%';
    audio.currentTime = 0;
});

progressBar.addEventListener('click', (e) => {
    const rect = progressBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * audio.duration;
});

volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value / 100;
});

audio.volume = 0.7;

function updatePlayIcon() {
    if (isPlaying) {
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    } else {
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    }
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}
