// Shoots & reels: reels play muted while on screen; tap to play with sound.
const reels = [...document.querySelectorAll('[data-reel]')];
if (reels.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); }
      else { v.pause(); if (!v.muted) { v.muted = true; v.parentElement.classList.remove('is-sound'); } }
    });
  }, { threshold: 0.5 });
  reels.forEach((v) => io.observe(v));
  document.querySelectorAll('[data-sound]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.parentElement.querySelector('video');
      const on = v.muted;
      reels.forEach((o) => { o.muted = true; o.parentElement.classList.remove('is-sound'); });
      v.muted = !on;
      btn.parentElement.classList.toggle('is-sound', on);
      btn.setAttribute('aria-label', on ? 'Mute' : 'Play with sound');
      v.play().catch(() => {});
    });
  });
}
