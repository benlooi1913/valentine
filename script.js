const messages = [
    "Are you sure?",
    "Really sure??",
    "Are you positive? 🥺",
    "Pookie please...",
    "Just think about it!",
    "If you say no, I will be really sad...",
    "I will be very sad...",
    "I will be very very very sad... 💔",
    "Ok fine, I will stop asking...",
    "Just kidding, say yes please! ❤️",
    "Pretty please with cherries on top?",
    "I'm going to ask again... and again...",
    "You know what? Just yes. 😊"
];

let messageIndex = 0;
let isMusicPlaying = true;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.2}px`;
}

function handleYesClick() {
    // Save current audio position and state before navigating
    const audio = document.getElementById('backgroundMusic');
    if (audio) {
        localStorage.setItem('audioCurrentTime', audio.currentTime);
        localStorage.setItem('audioPlaying', !audio.paused);
    }
    
    // Create celebration effect with hearts
    createHeartExplosion();
    
    // Navigate after a short delay for effect
    setTimeout(() => {
        window.location.href = "yes_page.html";
    }, 500);
}

// Create heart explosion effect when Yes is clicked
function createHeartExplosion() {
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💓', '💞'];
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = window.innerHeight + 'px';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.zIndex = '9999';
            heart.style.pointerEvents = 'none';
            heart.style.animation = `float-up ${Math.random() * 2 + 2}s ease-in forwards`;
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 4000);
        }, i * 30);
    }
}

// Add CSS animation for falling hearts
const style = document.createElement('style');
style.textContent = `
    @keyframes float-up {
        0% {
            opacity: 1;
            transform: translateY(0) rotateZ(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(-100vh) rotateZ(360deg);
        }
    }
`;
document.head.appendChild(style);

// Music control function
function toggleMusic() {
    const audio = document.getElementById('backgroundMusic');
    const musicBtn = document.getElementById('musicToggle');
    
    if (isMusicPlaying) {
        audio.pause();
        musicBtn.classList.add('muted');
        musicBtn.innerHTML = '<span class="music-icon">🔇</span>';
        isMusicPlaying = false;
    } else {
        audio.play();
        musicBtn.classList.remove('muted');
        musicBtn.innerHTML = '<span class="music-icon">🔊</span>';
        isMusicPlaying = true;
    }
}

// Initialize background music with reliable autoplay
window.addEventListener('load', function() {
    const audio = document.getElementById('backgroundMusic');
    if (audio) {
        audio.volume = 0.5;
        
        // Restore saved audio position
        const savedTime = localStorage.getItem('audioCurrentTime');
        if (savedTime) {
            audio.currentTime = parseFloat(savedTime);
        }
        
        // Force play
        audio.play().then(() => {
            console.log("Audio is playing");
            isMusicPlaying = true;
        }).catch(err => {
            console.log("Autoplay blocked, user interaction required");
            isMusicPlaying = false;
        });
    }
});

// Save audio position every second
setInterval(function() {
    const audio = document.getElementById('backgroundMusic');
    if (audio && !audio.paused) {
        localStorage.setItem('audioCurrentTime', audio.currentTime);
    }
}, 1000);

// No button evasion feature - runs away from cursor
const noButton = document.querySelector('.no-button');
if (noButton) {
    noButton.addEventListener('mouseover', function(e) {
        const randomX = (Math.random() - 0.5) * 400;
        const randomY = (Math.random() - 0.5) * 200;
        noButton.style.transform = `translate(${randomX}px, ${randomY}px)`;
    });

    // Also move when cursor gets too close
    document.addEventListener('mousemove', function(e) {
        const rect = noButton.getBoundingClientRect();
        const buttonCenterX = rect.left + rect.width / 2;
        const buttonCenterY = rect.top + rect.height / 2;
        
        const distanceX = e.clientX - buttonCenterX;
        const distanceY = e.clientY - buttonCenterY;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
        
        // If cursor is within 120px of button center, make it run away
        if (distance < 120) {
            const randomX = (Math.random() - 0.5) * 400;
            const randomY = (Math.random() - 0.5) * 200;
            noButton.style.transform = `translate(${randomX}px, ${randomY}px)`;
        }
    });
}