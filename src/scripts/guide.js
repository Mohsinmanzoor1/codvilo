// Guide pages: reading progress bar, active table-of-contents link, copy-link button.
const bar = document.querySelector('[data-gd-progress]');
const article = document.querySelector('.gd-content');
if (bar && article) {
  const update = () => {
    const r = article.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    bar.style.transform = `scaleX(${p})`;
  };
  addEventListener('scroll', update, { passive: true });
  update();
}

const links = new Map([...document.querySelectorAll('[data-toc]')].map((a) => [a.dataset.toc, a]));
if (links.size) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.remove('is-on'));
      links.get(e.target.id)?.classList.add('is-on');
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('[data-sec]').forEach((s) => io.observe(s));
}

document.querySelectorAll('[data-copy]').forEach((b) => {
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Link copied'; } catch { b.textContent = b.dataset.copy; }
    setTimeout(() => { b.textContent = 'Copy link'; }, 2000);
  });
});
