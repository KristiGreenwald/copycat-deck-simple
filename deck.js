document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  const total = slides.length;
  let current = 1;

  const counter = document.querySelector('.nav-current');
  const fill = document.querySelector('.progress-fill');

  function go(n) {
    if (n < 1 || n > total) return;
    current = n;
    slides.forEach((s, i) => {
      s.classList.toggle('active', i + 1 === current);
    });
    counter.textContent = current;
    fill.style.width = `${(current / total) * 100}%`;
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); go(current + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); go(current - 1); }
  });

  let tx = 0;
  document.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  document.querySelector('.deck').addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    go(current + (e.clientX / window.innerWidth > 0.5 ? 1 : -1));
  });

  go(1);
});
