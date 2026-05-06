const audio = document.getElementById('lauvSong');
const startBtn = document.getElementById('startBtn');
const musicBtnHome = document.getElementById('musicToggle');
const musicBtnSmall = document.getElementById('musicToggleSmall');

// --- LOGIKA MUSIK ---
function updateIcon(playing) {
    if (musicBtnHome) musicBtnHome.innerText = playing ? "||" : "♬";
    if (musicBtnSmall) {
        const iconSmall = document.getElementById('musicIconSmall');
        if (iconSmall) iconSmall.innerText = playing ? "||" : "♬";
    }
}

function toggleMusic() {
    if (audio.paused) {
        audio.play();
        localStorage.setItem('musicPlaying', 'true');
        updateIcon(true);
    } else {
        audio.pause();
        localStorage.setItem('musicPlaying', 'false');
        updateIcon(false);
    }
}

// Jalankan saat pindah halaman
window.addEventListener('load', () => {
    const isPlaying = localStorage.getItem('musicPlaying') === 'true';
    const lastTime = localStorage.getItem('musicTime');

    if (lastTime) audio.currentTime = parseFloat(lastTime);
    if (isPlaying) {
        audio.play().then(() => updateIcon(true)).catch(() => console.log("Klik layar untuk lanjut musik"));
    }
});

// Simpan detik lagu
if (audio) {
    audio.ontimeupdate = () => { localStorage.setItem('musicTime', audio.currentTime); };
}

// Pasang Klik (Hanya jika tombol ada)
if (musicBtnHome) musicBtnHome.addEventListener('click', toggleMusic);
if (musicBtnSmall) musicBtnSmall.addEventListener('click', toggleMusic);

// --- NAVIGASI & START ---
if (startBtn) {
    startBtn.addEventListener('click', () => {
        startBtn.classList.add('pop-animation');
        setTimeout(() => { window.location.href = "about.html"; }, 250);
    });
}

document.querySelectorAll('.pill-nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = this.getAttribute('href');
        this.classList.add('clicked');
        setTimeout(() => { window.location.href = target; }, 400);
    });
});

// ANIMASI SCROLL
const items = document.querySelectorAll(".project-item");

window.addEventListener("scroll", () => {
    items.forEach(item => {
        const top = item.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            item.querySelector(".project-text").classList.add("show");
            item.querySelector(".project-img").classList.add("show");
        }
    });
});

// MUSIC
const music = document.getElementById("music");
const btn = document.getElementById("musicBtn");

btn.onclick = () => {
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
};



