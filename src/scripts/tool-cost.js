// Shopify cost calculator: recalculates on every input.
const form = document.querySelector('[data-cost]');
if (form) {
  const PLANS = JSON.parse(form.dataset.plans);
  const CODVILO = Number(form.dataset.codvilo);
  const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
  const num = (name) => Math.max(0, Number(form.elements[name].value) || 0);
  const out = (k, v) => { const el = form.querySelector(`[data-o="${k}"]`); if (el) el.textContent = v; };
  const other = form.querySelector('[data-other]');
  const calc = () => {
    const plan = PLANS[form.elements.plan.value];
    const planCost = form.elements.bill.value === 'y' ? plan.y : plan.m;
    const apps = num('apps') * num('appCost');
    const domain = num('domain') / 12;
    const sales = num('sales');
    const orders = sales / Math.max(1, num('aov'));
    const fees = sales * (num('pct') / 100) + orders * num('fixed');
    const mkt = num('mkt');
    const build = { diy: 0, codvilo: CODVILO, other: num('otherBuild') }[form.elements.build.value];
    other.hidden = form.elements.build.value !== 'other';
    const monthly = planCost + apps + domain + fees + mkt;
    const once = build + num('theme');
    out('planName', plan.name);
    out('plan', money(planCost));
    out('apps', money(apps));
    out('domain', money(domain));
    out('fees', money(fees));
    out('mkt', money(mkt));
    out('once', money(once));
    out('monthly', money(monthly));
    out('year1', money(monthly * 12 + once));
    out('year2', money(monthly * 12));
  };
  form.addEventListener('input', calc);
  form.addEventListener('change', calc);
  calc();
}
