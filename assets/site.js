// Shared behaviour for every page: helpers, theme, mobile menu, reveal, count-up, active nav.
(function () {
  const $ = (id) => document.getElementById(id);
  const htmlEl = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let toastTimer;
  function showToast(msg) {
    const t = $('toast');
    if (!t) return;
    $('toastMsg').textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add('hidden'), 2000);
  }
  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast(label); } catch (e) { showToast('Copy unavailable'); }
    document.body.removeChild(ta);
  }
  function copyText(text, label = 'Copied') {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => fallbackCopy(text, label));
    } else fallbackCopy(text, label);
  }

  // Theme
  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    const label = $('themeLabel');
    if (label) label.textContent = theme === 'dark' ? 'Light' : 'Dark';
    try { localStorage.setItem('nb_theme', theme); } catch (e) {}
  }
  let saved = null;
  try { saved = localStorage.getItem('nb_theme'); } catch (e) {}
  applyTheme(saved === 'light' ? 'light' : 'dark');
  const themeBtn = $('themeToggleBtn');
  if (themeBtn) themeBtn.addEventListener('click', () => {
    applyTheme(htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  // Mobile menu
  const mobileMenu = $('mobileMenu');
  const mobileBtn = $('mobileMenuBtn');
  if (mobileMenu && mobileBtn) {
    mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => mobileMenu.classList.add('hidden')));
  }

  // Count-up stats
  function countUp(el) {
    const target = parseFloat(el.dataset.to);
    const dec = parseInt(el.dataset.dec || '0', 10);
    const suffix = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = target.toFixed(dec) + suffix; return; }
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 1200);
      el.textContent = (target * (1 - Math.pow(1 - k, 3))).toFixed(dec) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // Scroll reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      en.target.querySelectorAll('.count').forEach(countUp);
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // Active nav link
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('header a[href]').forEach((a) => {
    if (a.getAttribute('href') === here) { a.style.color = 'var(--text)'; a.setAttribute('aria-current', 'page'); }
  });

  window.$ = $;
  window.showToast = showToast;
  window.copyText = copyText;
  window.reduceMotion = reduceMotion;
})();
