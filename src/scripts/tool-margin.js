// Profit margin & pricing calculator.
const form = document.querySelector('[data-margin]');
if (form) {
  const money = (n) => (n < 0 ? '−$' : '$') + Math.abs(n).toFixed(2);
  const pct = (n) => (isFinite(n) ? Math.round(n) + '%' : '–');
  const num = (name) => Math.max(0, Number(form.elements[name].value) || 0);
  const out = (k, v) => { const el = form.querySelector(`[data-o="${k}"]`); if (el) el.textContent = v; };
  const badge = form.querySelector('[data-o="badge"]');
  const calc = () => {
    const landed = num('cost') + num('pack') + num('ship') + num('other');
    const price = num('price');
    const fees = price > 0 ? price * (num('pct') / 100) + num('fixed') : 0;
    const ads = num('ads');
    const total = landed + fees + ads;
    const profit = price - total;
    const margin = price > 0 ? (profit / price) * 100 : NaN;
    const markup = landed > 0 ? ((price - landed) / landed) * 100 : NaN;
    const maxAds = price - landed - fees;
    out('landed', money(landed)); out('fees', money(fees)); out('ads', money(ads)); out('total', money(total));
    out('profit', money(profit)); out('margin', pct(margin)); out('marginSmall', `${pct(margin)} margin`);
    out('markup', pct(markup)); out('maxAds', money(Math.max(0, maxAds)));
    out('roas', maxAds > 0 ? (price / maxAds).toFixed(2) + '×' : 'Not profitable');
    out('p2', money(landed * 2)); out('p25', money(landed * 2.5)); out('p3', money(landed * 3));
    badge.className = 'tl-badge';
    if (!isFinite(margin)) { badge.textContent = 'Enter a selling price'; return; }
    if (profit < 0) { badge.classList.add('is-bad'); badge.textContent = 'Losing money on each sale'; }
    else if (margin < 20) { badge.classList.add('is-ok'); badge.textContent = 'Thin margin: little room for discounts'; }
    else { badge.classList.add('is-good'); badge.textContent = 'Healthy margin'; }
  };
  form.addEventListener('input', calc);
  calc();
}
