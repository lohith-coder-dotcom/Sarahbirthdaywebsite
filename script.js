const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
const surpriseBtn = document.getElementById('surpriseBtn');
const gallerySection = document.getElementById('gallerySection');
const confettiContainer = document.getElementById('confetti');

let isPlaying = false;
let hasSurprised = false;

const musicIcon = musicToggle.querySelector('.music-icon');
const volumeOffIcon = musicToggle.querySelector('.volume-off-icon');

musicToggle.addEventListener('click', toggleMusic);
surpriseBtn.addEventListener('click', handleSurprise);

function toggleMusic() {
    if (isPlaying) {
        bgMusic.pause();
        musicIcon.style.display = 'block';
        volumeOffIcon.style.display = 'none';
    } else {
        bgMusic.play();
        musicIcon.style.display = 'none';
        volumeOffIcon.style.display = 'block';
    }
    isPlaying = !isPlaying;
}

function handleSurprise() {
    if (hasSurprised) return;
    hasSurprised = true;

    gallerySection.style.display = 'block';
    surpriseBtn.style.display = 'none';

    if (!isPlaying) {
        bgMusic.play();
        isPlaying = true;
        musicIcon.style.display = 'none';
        volumeOffIcon.style.display = 'block';
    }

    createConfetti();
}

function createConfetti() {
    const colors = ['#ec4899', '#f472b6', '#f9a8d4', '#ffffff', '#fce7f3'];
    const confettiCount = 100;

    for (let i = 0; i < confettiCount; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';

        const left = Math.random() * 100;
        const duration = 2 + Math.random() * 3;
        const delay = Math.random() * 0.5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = 8 + Math.random() * 8;
        const isCircle = Math.random() > 0.5;

        piece.style.left = left + '%';
        piece.style.width = size + 'px';
        piece.style.height = size + 'px';
        piece.style.backgroundColor = color;
        piece.style.borderRadius = isCircle ? '50%' : '0%';
        piece.style.top = '-20px';
        piece.style.animationDuration = duration + 's';
        piece.style.animationDelay = delay + 's';
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;

        confettiContainer.appendChild(piece);

        setTimeout(() => piece.remove(), (duration + delay) * 1000);
    }
}
