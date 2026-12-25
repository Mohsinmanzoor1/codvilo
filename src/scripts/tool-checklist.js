// Interactive checklist: progress saved to localStorage (per browser).
const root = document.querySelector('[data-check]');
if (root) {
  const KEY = 'codvilo-launch-checklist-v1';
  const boxes = [...root.querySelectorAll('input[type="checkbox"]')];
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { saved = {}; }
  boxes.forEach((b) => { b.checked = !!saved[b.dataset.key]; });
  const render = () => {
    const done = boxes.filter((b) => b.checked).length;
    const pct = Math.round((done / boxes.length) * 100);
    root.querySelector('[data-done]').textContent = done;
    root.querySelector('[data-fill]').style.width = pct + '%';
    root.querySelector('[data-pct]').textContent = pct === 100 ? 'Ready to launch 🎉' : `${pct}% ready`;
    root.querySelectorAll('[data-group]').forEach((g) => {
      const bs = [...g.querySelectorAll('input')]; const d = bs.filter((b) => b.checked).length;
      g.querySelector('[data-gdone]').textContent = d;
      g.classList.toggle('is-done', d === bs.length);
    });
  };
  const save = () => {
    const s = {}; boxes.forEach((b) => { if (b.checked) s[b.dataset.key] = 1; });
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  };
  root.addEventListener('change', () => { save(); render(); });
  root.querySelector('[data-reset]').addEventListener('click', () => {
    if (!confirm('Clear all ticks?')) return;
    boxes.forEach((b) => { b.checked = false; }); save(); render();
  });
  root.querySelector('[data-print]').addEventListener('click', () => {
    root.querySelectorAll('details').forEach((d) => { d.open = true; }); print();
  });
  render();
}
