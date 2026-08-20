/* ============================================================
   MANGO - shared engine for all 3 pages
   ============================================================ */
window.CONFIG = {
  name: 'DIEGO_DIAZ_M',
  email: 'contact@ntksolutions.com',
  web3forms: '11d5ef71-572e-4702-bc90-8e9e630de7f3', /* Access Key de Web3Forms (pública de diseño, va en el frontend) */
  github: 'https://github.com/Ddm140207',
  linkedin: 'https://www.linkedin.com/in/diego-diaz-montero-0ab275347',
  promptary: 'https://github.com/Ddm140207/Promptary',
  quantmark: 'https://github.com/Ddm140207/QuantMark',
  mimic: 'https://mimic-ia.com',
  ntk: 'https://ntksolutions.com'
};
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Auto fit viewport (scale down on small/mid screens) ---------- */
(function fitViewport() {
  const DESIGN = 1600, MIN = 0.68, MAX = 1;
  function apply() {
    const w = window.innerWidth;
    if (w < 900) { document.documentElement.style.zoom = '1'; return; }
    const scale = Math.max(MIN, Math.min(MAX, w / DESIGN));
    document.documentElement.style.zoom = scale.toFixed(3);
  }
  apply();
  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(apply, 120); });
})();

/* ---------- Theme (light/dark) ---------- */
const themeToggle = $('#themeToggle');
const rootEl = document.documentElement;
function applyTheme(t) {
  rootEl.setAttribute('data-theme', t);
  try { localStorage.setItem('theme', t); } catch (e) {}
  if (themeToggle) themeToggle.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
}
if (themeToggle) themeToggle.addEventListener('click', () => applyTheme(rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------- Footer year + social link wiring ---------- */
if ($('#year')) $('#year').textContent = new Date().getFullYear();
$$('[data-link]').forEach(a => {
  const k = a.dataset.link;
  if (CONFIG[k] && CONFIG[k] !== '#') a.href = CONFIG[k];
});

/* ---------- Copy email ---------- */
const copyBtn = $('#copyEmailBtn');
if (copyBtn) copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(CONFIG.email);
    const ic = $('#copyEmailIcon');
    if (ic) ic.textContent = '✓';
    toast('EMAIL_COPIED_TO_CLIPBOARD');
    setTimeout(() => { if (ic) ic.textContent = '⧉'; }, 1800);
  } catch (e) { toast('COPY_FAILED - SELECT MANUALLY'); }
});

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('active'); io.unobserve(en.target); } });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach(el => io.observe(el));
if (reduced) $$('.reveal').forEach(el => el.classList.add('active'));

/* ---------- Scroll spy ---------- */
const navLinks = $$('.nav-links a');
if (navLinks.length) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id], header[id]').forEach(s => spy.observe(s));
}

/* ---------- Smooth scroll CTAs ---------- */
$$('[data-scroll]').forEach(btn => btn.addEventListener('click', () => {
  const t = document.querySelector(btn.dataset.scroll);
  if (t) t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}));

/* ---------- Mobile menu ---------- */
const burger = $('#burger'), mMenu = $('#mobileMenu');
if (burger && mMenu) {
  burger.addEventListener('click', () => {
    const open = mMenu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => { mMenu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));
}

/* ---------- Magnetic nodes/icons ---------- */
if (!reduced && matchMedia('(pointer:fine)').matches) {
  $$('.magnetic, .node, .linkpod').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * .1}px, ${y * .1}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

/* ---------- Typewriter roles (About) ---------- */
(function typewriter() {
  const el = $('#typewriter');
  if (!el) return;
  const roles = ['DATA SCIENCE', 'AI STRATEGY', 'LEADERSHIP'];
  let ri = 0, ci = 0, del = false;
  const tick = () => {
    const word = roles[ri];
    el.textContent = (del ? word.slice(0, ci) : word.slice(0, ci + 1)) + ' // ';
    if (!del) { ci++; if (ci === word.length) { del = true; return setTimeout(tick, 1600); } }
    else { ci--; if (ci === 0) { del = false; ri = (ri + 1) % roles.length; } }
    setTimeout(tick, del ? 30 : 55);
  };
  setTimeout(tick, 900);
})();

/* ============================================================
   Forms helpers - Web3Forms (static-friendly) con fallback mailto
   ============================================================ */
function fallbackMailto(subject, body) {
  location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}
async function sendWeb3(payload) {
  if (!CONFIG.web3forms) return null;
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.assign({ access_key: CONFIG.web3forms, botcheck: '' }, payload))
    });
    const data = await res.json();
    return data && data.success ? data : null;
  } catch (e) { return null; }
}
/* ============================================================
   CONTACT FORM - Web3Forms con fallback mailto
   ============================================================ */
const contactForm = $('#contactForm');
if (contactForm) {
  const statusEl = $('#formStatus');
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('#cName').value.trim(), mail = $('#cMail').value.trim(), reason = $('#cReason').value.trim(), msg = $('#cMsg').value.trim();
    if (!name || !mail || !reason || !msg) return statusEl.textContent = 'ERR: ALL_FIELDS_REQUIRED';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return statusEl.textContent = 'ERR: INVALID_COMM_CHANNEL';
    const btn = contactForm.querySelector('button[type=submit]');
    const original = btn.innerHTML;
    btn.disabled = true; btn.textContent = 'TRANSMITTING...';
    window.__schedPrefill = { name, company: reason };
    const data = await sendWeb3({ subject: '[CONTACT] ' + name + ' - ' + reason, name, email: mail, message: 'Reason: ' + reason + '\n\n' + msg });
    if (data) {
      statusEl.textContent = 'TRANSMISSION_OK - DELIVERED VIA WEB3FORMS';
      $('#bookPrompt').style.display = 'block';
    } else {
      statusEl.textContent = 'FORM_OFFLINE - OPENING MAIL CLIENT...';
      fallbackMailto('[CONTACT] ' + name + ' - ' + reason, 'Reason: ' + reason + '\n\nFrom: ' + name + ' <' + mail + '>\n\n' + msg);
    }
    btn.disabled = false; btn.innerHTML = original;
  });
  const bookYes = $('#bookYes'), bookNo = $('#bookNo'), bookPrompt = $('#bookPrompt');
  if (bookYes) bookYes.addEventListener('click', () => {
    if (bookPrompt) bookPrompt.style.display = 'none';
    const pre = window.__schedPrefill || {};
    const sNameI = $('#sName'), sReasonI = $('#sReason');
    if (sNameI) sNameI.value = pre.name || '';
    if (sReasonI) sReasonI.value = pre.company || '';
    const gate = $('#schedGate'), cal = $('#schedCalendar');
    if (gate) gate.style.display = 'block';
    if (cal) cal.style.display = 'none';
    openBooking();
  });
  if (bookNo) bookNo.addEventListener('click', () => { if (bookPrompt) bookPrompt.style.display = 'none'; toast('CHECK_EMAIL_FOR_MESSAGE'); });
}

/* ============================================================
   BOOKING MODAL - overlay sobre la página (fade)
   ============================================================ */
const bookingOverlay = $('#bookingOverlay');
function openBooking() { if (bookingOverlay) bookingOverlay.classList.add('open'); }
function closeBooking() { if (bookingOverlay) bookingOverlay.classList.remove('open'); }
function resetBooking() {
  const gate = $('#schedGate'), cal = $('#schedCalendar');
  if (gate) gate.style.display = 'block';
  if (cal) cal.style.display = 'none';
  const sNameI = $('#sName'), sReasonI = $('#sReason');
  if (sNameI) sNameI.value = '';
  if (sReasonI) sReasonI.value = '';
}
if (bookingOverlay) {
  const bClose = $('#bookingClose');
  if (bClose) bClose.addEventListener('click', () => { resetBooking(); closeBooking(); });
  bookingOverlay.addEventListener('click', e => { if (e.target === bookingOverlay) { resetBooking(); closeBooking(); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && bookingOverlay.classList.contains('open')) { resetBooking(); closeBooking(); } });
}

/* ============================================================
   SESSION SCHEDULER GATE - register name + reason, then Google iframe
   ============================================================ */
const schedGo = $('#schedGo');
if (schedGo) {
  const gate = $('#schedGate'), cal = $('#schedCalendar');
  const sName = $('#sName'), sReason = $('#sReason');
  const schedData = { name: '', company: '' };
  const backToGate = () => { resetBooking(); const f = $('#sName'); if (f) f.focus(); };
  schedGo.addEventListener('click', () => {
    schedData.name = sName.value.trim();
    schedData.company = sReason.value.trim();
    if (!schedData.company) return toast('ENTER_REASON_FIRST');
    gate.style.display = 'none';
    cal.style.display = 'block';
  });
  $('#schedDone').addEventListener('click', () => {
    const subject = '[BOOKING] ' + schedData.name + (schedData.company ? ' - ' + schedData.company : '');
    const body = 'Hi Diego,\n\nI just booked a session in your scheduler. Please review your Google Calendar.\n\nName: ' + schedData.name + '\nReason: ' + (schedData.company || '-');
    fallbackMailto(subject, body);
    toast('CHECKED_CALENDAR');
    backToGate();
  });
}

/* ============================================================
   GITHUB LIVE REPOS — public repos via GitHub API (no key needed)
   ============================================================ */
const ghReposEl = $('#ghRepos');
if (ghReposEl) {
  (async () => {
    const user = (CONFIG.github || '').split('/').pop();
    const langs = { Python:'#3572A5', TypeScript:'#3178c6', JavaScript:'#f1e05a', SQL:'#e38c00', HTML:'#e34c26', CSS:'#563d7c', 'C++':'#f34b7d', Java:'#b07219', Jupyter:'#DA5B0B', R:'#198CE7', Go:'#00ADD8', Rust:'#dea584' };
    const mkCard = r => {
      const desc = r.description ? r.description : 'No description yet.';
      const topics = (r.topics || []).slice(0, 4).map(t => '<span class="tag">' + t + '</span>').join(' ');
      const lang = r.language || 'N/A';
      const color = langs[lang] || '#8d90a2';
      const card = document.createElement('article');
      card.className = 'glass prj-card';
      card.innerHTML = `
        <div class="terminal-dot primary"></div>
        <div class="prj-top">
          <h3 class="h3 mono" style="font-size:17px"><a href="${r.html_url}" target="_blank" rel="noopener">${r.name}</a></h3>
          <span class="prj-status mono">★ ${r.stargazers_count} · ${r.forks_count}</span>
        </div>
        <p class="prj-desc">${desc.length > 150 ? desc.slice(0, 147) + '...' : desc}</p>
        ${topics ? '<div class="prj-foot" style="justify-content:flex-start">' + topics + '</div>' : ''}
        <div class="tech-line"></div>
        <div class="prj-foot">
          <span class="prj-tech mono"><span style="color:${color}">●</span> ${lang}</span>
          <span class="prj-status mono">${r.fork ? 'FORK' : 'ORIGINAL'} · <a href="${r.html_url}" target="_blank" rel="noopener">OPEN →</a></span>
        </div>`;
      return card;
    };
    try {
      const res = await fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=100`, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const repos = await res.json();
      if (!Array.isArray(repos) || !repos.length) { ghReposEl.innerHTML = '<div class="mono muted" style="padding:32px 26px">NO_PUBLIC_REPOS_FOUND</div>'; return; }
      ghReposEl.innerHTML = '';
      repos.forEach(r => ghReposEl.appendChild(mkCard(r)));
      const count = $('#ghCount');
      if (count) count.textContent = repos.length;
    } catch (e) {
      ghReposEl.innerHTML = '<div class="mono muted" style="padding:32px 26px">GITHUB_API_OFFLINE - check connection (rate limit or offline)</div>';
    }
  })();
}

/* ============================================================
   SOCIALS - share button (mobile-first bio page)
   ============================================================ */
const shareBtn = $('#socShare');
if (shareBtn) shareBtn.addEventListener('click', async () => {
  try {
    await navigator.share({ title: 'DIEGO_DIAZ_M', url: location.href });
  } catch (e) {
    try { await navigator.clipboard.writeText(location.href); toast('LINK_COPIED'); }
    catch (e2) { toast('COPY_FAILED'); }
  }
});

/* ============================================================
   TESTIMONIALS CAROUSEL - auto-advance, pause on hover/touch
   ============================================================ */
const tstScroll = $('#tstScroll');
if (tstScroll) {
  const wrap = tstScroll.closest('section'),
        prev = $('#tstPrev'), next = $('#tstNext'), dots = $('#tstDots'),
        cards = tstScroll.children;
  let pages = 1, cur = 0, timer = null, interacted = false, suspended = false;
  const perView = () => window.innerWidth >= 1000 ? 3 : window.innerWidth >= 640 ? 2 : 1;
  const buildDots = () => {
    if (!dots) return;
    dots.innerHTML = '';
    for (let i = 0; i < pages; i++) {
      const d = document.createElement('button');
      d.className = 'tst-dot' + (i === cur ? ' active' : '');
      d.setAttribute('aria-label', 'Go to testimonial group ' + (i + 1));
      d.addEventListener('click', () => { interacted = true; goTo(i); });
      dots.appendChild(d);
    }
  };
  const refresh = () => {
    pages = Math.max(1, Math.ceil(cards.length / perView()));
    if (cur > pages - 1) cur = pages - 1;
    buildDots();
  };
  const goTo = i => {
    cur = i >= pages ? 0 : i < 0 ? pages - 1 : i;
    const card = cards[Math.min(cur * perView(), cards.length - 1)];
    if (card) tstScroll.scrollTo({ left: card.offsetLeft - tstScroll.offsetLeft, behavior: 'smooth' });
    [...dots.children].forEach((d, idx) => d.classList.toggle('active', idx === cur));
  };
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  const schedule = ms => { stop(); timer = setInterval(() => { if (!suspended && !interacted) goTo(cur + 1); }, ms || 7000); };
  const nav = dir => { interacted = true; goTo(cur + dir); schedule(9000); };
  if (prev) prev.addEventListener('click', () => nav(-1));
  if (next) next.addEventListener('click', () => nav(1));
  if (wrap) wrap.addEventListener('mouseenter', stop);
  if (wrap) wrap.addEventListener('mouseleave', () => { if (!suspended) schedule(7000); });
  tstScroll.addEventListener('touchstart', stop, { passive: true });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(inView => {
      inView.forEach(entry => {
        suspended = !entry.isIntersecting;
        if (suspended) stop();
        else schedule(7000);
      });
    }, { threshold: 0.25 }).observe(wrap);
  }
  window.addEventListener('resize', () => { refresh(); goTo(0); });
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) interacted = true;
  refresh();
  goTo(0);
  schedule(7000);
}