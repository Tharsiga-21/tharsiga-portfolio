const hero = document.querySelector('#hero');

for (let i = 0; i < 50; i++) {
  const star = document.createElement('div');
  star.classList.add('particle');
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.animationDelay = Math.random() * 3 + 's';
  star.style.animationDuration = (Math.random() * 3 + 2) + 's';
  hero.appendChild(star);
}

const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

sections.forEach(section => {
  observer.observe(section);
});

let playing = false;
const music = document.getElementById('bg-music');

function toggleMusic() {
  if (playing) {
    music.pause();
    document.querySelector('.music-btn').textContent = '🎵';
  } else {
    music.play();
    document.querySelector('.music-btn').textContent = '⏸';
  }
  playing = !playing;
}

document.querySelector('.btn').addEventListener('click', function() {
  if (!playing) {
    music.play();
    document.querySelector('.music-btn').textContent = '⏸';
    playing = true;
  }
});
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 1000);
  }, 2500);
});
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX - 10 + 'px';
  cursor.style.top = e.clientY - 10 + 'px';
  cursorDot.style.left = e.clientX - 3 + 'px';
  cursorDot.style.top = e.clientY - 3 + 'px';
});