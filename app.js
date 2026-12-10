// DailyWise calculators. All calculations run in the browser; nothing is sent or stored.
const $ = id => document.getElementById(id),
  f = (n, d = 2) => Number(n).toLocaleString('en-IN', { maximumFractionDigits: d });

function calc(t) {
  let a, b, c, o;
  if (t === 'pct') {
    a = +$('pa').value; b = +$('pb').value; o = $('po');
    o.textContent = Number.isFinite(a * b) ? `${f(b * a / 100)}` : 'Enter valid numbers';
  }
  if (t === 'gst') {
    a = +$('ga').value; b = +$('gr').value; o = $('go');
    o.textContent = a >= 0 ? `GST ₹${f(a * b / 100)} · Total ₹${f(a * (1 + b / 100))}` : 'Enter a valid amount';
  }
  if (t === 'emi') {
    a = +$('ep').value; b = +$('er').value / 1200; c = +$('en').value; o = $('eo');
    let m = b === 0 ? a / c : a * b * Math.pow(1 + b, c) / (Math.pow(1 + b, c) - 1);
    o.textContent = a > 0 && c > 0 && b >= 0 ? `Monthly EMI ₹${f(m)} · Total ₹${f(m * c)}` : 'Enter valid loan details';
  }
  if (t === 'age') {
    o = $('ao');
    let d = new Date($('ad').value + 'T00:00:00'), n = new Date();
    if (!$('ad').value || d > n) { o.textContent = 'Choose a valid past date'; return; }
    let y = n.getFullYear() - d.getFullYear(), m = n.getMonth() - d.getMonth(), days = n.getDate() - d.getDate();
    if (days < 0) { m--; days += new Date(n.getFullYear(), n.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    o.textContent = `${y} years, ${m} months, ${days} days`;
  }
  if (t === 'disc') {
    a = +$('dp').value; b = +$('dr').value; o = $('do');
    o.textContent = a >= 0 && b >= 0 && b <= 100 ? `Save ₹${f(a * b / 100)} · Final ₹${f(a * (1 - b / 100))}` : 'Enter a valid price and 0–100% discount';
  }
  if (t === 'len') {
    a = +$('lv').value; o = $('lo');
    let u = { meter: 1, kilometer: 1000, centimeter: .01, foot: .3048, inch: .0254 };
    // Up to 6 decimals so small conversions (e.g. inch → kilometer) don't round to 0.
    o.textContent = Number.isFinite(a) ? `${f(a * u[$('lf').value] / u[$('lt').value], 6)} ${$('lt').value}(s)` : 'Enter a value';
  }
}

// Tool search filter
$('search').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  let shown = 0;
  document.querySelectorAll('.grid article').forEach(x => {
    const hide = !x.dataset.name.includes(q);
    x.classList.toggle('hidden', hide);
    if (!hide) shown++;
  });
  $('noresults').hidden = shown > 0;
});

// Pressing Enter in a calculator field runs that calculator
document.querySelectorAll('.grid article').forEach(card => {
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.matches('input,select')) {
      e.preventDefault();
      card.querySelector('button').click();
    }
  });
});
