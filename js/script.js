/* ============================================================
   ChamsAccess Innovation Summit 2026 — Scripts
   Extracted from index.html (original inline <script> block).
   Handles: header scroll state, countdown, scroll reveals,
   the animated asset-network signature, and form submission
   to the Google Apps Script endpoint.
   ============================================================ */

/* ============================================================
   CONFIG — your live Apps Script endpoint
   ============================================================ */
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwNGrXgTJQ0CI1pkUQjUosUdknBrRgOaW56Th5cUo50Dd-EyPSpajkUMZwWGqzjMnIknw/exec";
const EVENT_DATE = new Date("2026-08-06T10:00:00+01:00"); // Lagos time (WAT, UTC+1)

/* ---------------- Header scroll state ---------------- */
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------------- Footer year ---------------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------------- Countdown ---------------- */
const pad = n => String(n).padStart(2, '0');
const els = {
  d: document.getElementById('cd-days'),
  h: document.getElementById('cd-hours'),
  m: document.getElementById('cd-mins'),
  s: document.getElementById('cd-secs'),
};
function tick() {
  const diff = EVENT_DATE - new Date();
  if (diff <= 0) {
    els.d.textContent = '00'; els.h.textContent = '00'; els.m.textContent = '00'; els.s.textContent = '00';
    const label = document.querySelector('.countdown-label');
    if (label) label.textContent = 'The summit is here';
    return;
  }
  const dd = Math.floor(diff / 86400000);
  const hh = Math.floor(diff % 86400000 / 3600000);
  const mm = Math.floor(diff % 3600000 / 60000);
  const ss = Math.floor(diff % 60000 / 1000);
  els.d.textContent = pad(dd); els.h.textContent = pad(hh); els.m.textContent = pad(mm); els.s.textContent = pad(ss);
}
tick();
setInterval(tick, 1000);

/* ---------------- Reveal on scroll ---------------- */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}

/* ---------------- Asset-network signature ---------------- */
function buildNetwork(svg) {
  if (!svg) return;
  const W = 1200, H = 800;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const cols = 7, rows = 5, jitter = 70;
  const nodes = [];
  const stepX = W / (cols - 1), stepY = H / (rows - 1);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      nodes.push({
        x: c * stepX + (Math.random() - .5) * jitter,
        y: r * stepY + (Math.random() - .5) * jitter
      });
    }
  }
  const ns = 'http://www.w3.org/2000/svg';
  // links between near neighbours
  const maxD = Math.max(stepX, stepY) * 1.15;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
      if (Math.hypot(dx, dy) < maxD) {
        const line = document.createElementNS(ns, 'line');
        line.setAttribute('x1', nodes[i].x); line.setAttribute('y1', nodes[i].y);
        line.setAttribute('x2', nodes[j].x); line.setAttribute('y2', nodes[j].y);
        line.setAttribute('stroke', 'rgba(25,177,103,0.28)');
        line.setAttribute('stroke-width', '1');
        if (!reduceMotion) {
          const dur = (2.6 + Math.random() * 2.4).toFixed(2);
          const anim = document.createElementNS(ns, 'animate');
          anim.setAttribute('attributeName', 'stroke-opacity');
          anim.setAttribute('values', '0.06;0.32;0.06');
          anim.setAttribute('dur', dur + 's');
          anim.setAttribute('repeatCount', 'indefinite');
          anim.setAttribute('begin', (Math.random() * 2).toFixed(2) + 's');
          line.appendChild(anim);
        }
        svg.appendChild(line);
      }
    }
  }
  // tag nodes
  nodes.forEach((n) => {
    const rect = document.createElementNS(ns, 'rect');
    const size = 6;
    rect.setAttribute('x', n.x - size / 2); rect.setAttribute('y', n.y - size / 2);
    rect.setAttribute('width', size); rect.setAttribute('height', size);
    rect.setAttribute('rx', '1.5');
    rect.setAttribute('fill', 'rgba(25,177,103,0.85)');
    if (!reduceMotion) {
      const dur = (2.4 + Math.random() * 2.6).toFixed(2);
      const anim = document.createElementNS(ns, 'animate');
      anim.setAttribute('attributeName', 'opacity');
      anim.setAttribute('values', '0.35;1;0.35');
      anim.setAttribute('dur', dur + 's');
      anim.setAttribute('repeatCount', 'indefinite');
      anim.setAttribute('begin', (Math.random() * 2).toFixed(2) + 's');
      rect.appendChild(anim);
    }
    svg.appendChild(rect);
  });
}
buildNetwork(document.getElementById('heroNet'));
buildNetwork(document.getElementById('ctaNet'));

/* ---------------- Registration form ---------------- */
const form = document.getElementById('regForm');
const submitBtn = document.getElementById('submitBtn');
const banner = document.getElementById('formBanner');
const bannerMsg = document.getElementById('bannerMsg');
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setInvalid(input, bad) {
  input.closest('.field')?.classList.toggle('invalid', bad);
}
function showBanner(msg) { bannerMsg.textContent = msg; banner.classList.add('show'); }
function hideBanner() { banner.classList.remove('show'); }

function validate() {
  let ok = true;
  const fields = form.querySelectorAll('input[required], select[required]');
  fields.forEach(el => {
    if (el.type === 'checkbox') return;
    let bad = !el.value.trim();
    if (el.type === 'email' && !emailRe.test(el.value.trim())) bad = true;
    if (el.id === 'f-phone') { const digits = el.value.replace(/\D/g, ''); if (digits.length < 7) bad = true; }
    setInvalid(el, bad);
    if (bad) ok = false;
  });
  const consent = document.getElementById('f-consent');
  if (!consent.checked) { ok = false; consent.closest('.consent').style.color = 'var(--red)'; }
  else consent.closest('.consent').style.color = '';
  return ok;
}

// live-clear errors
form.querySelectorAll('input, select').forEach(el => {
  el.addEventListener('input', () => setInvalid(el, false));
  el.addEventListener('change', () => setInvalid(el, false));
});

function showSuccess(reference, email) {
  document.getElementById('formWrap').style.display = 'none';
  const success = document.getElementById('formSuccess');
  success.classList.add('show');
  if (reference) {
    document.getElementById('refBadge').style.display = 'inline-flex';
    document.getElementById('refCode').textContent = reference;
    document.getElementById('successMsg').textContent =
      'Thank you. Your request is in review — we\u2019ll confirm your seat by email. Your reference code is below.';
  } else {
    document.getElementById('successMsg').textContent =
      'Thank you. Your request is in review — we\u2019ve sent your reference code to ' + (email || 'your email') + '. Watch your inbox for confirmation.';
  }
  success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideBanner();
  if (!validate()) {
    showBanner('Please complete the highlighted fields.');
    return;
  }

  submitBtn.classList.add('is-loading');
  submitBtn.disabled = true;

  const data = {
    name:     form.name.value.trim(),
    company:  form.company.value.trim(),
    jobTitle: form.jobTitle.value.trim(),
    industry: form.industry.value,
    email:    form.email.value.trim(),
    phone:    form.phone.value.trim(),
    orgSize:  form.orgSize.value,
    solution: form.solution.value,
  };

  try {
    const res = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: new URLSearchParams(data) // form-encoded -> no CORS preflight; reaches Apps Script e.parameter
    });
    let payload = null;
    try { payload = await res.json(); } catch (_) { /* opaque/redirect — handled below */ }

    if (payload && payload.result === 'duplicate') {
      submitBtn.classList.remove('is-loading');
      submitBtn.disabled = false;
      setInvalid(form.email, true);
      showBanner('This email is already registered. We\u2019ll be in touch — check your inbox.');
      return;
    }
    if (payload && payload.result === 'error') {
      throw new Error(payload.message || 'Server error');
    }
    // success (readable) OR opaque response (request still reached the sheet)
    showSuccess(payload && payload.reference, data.email);

  } catch (err) {
    // Network/CORS read failure: the POST most likely still landed. Optimistic success.
    showSuccess(null, data.email);
  }
});
