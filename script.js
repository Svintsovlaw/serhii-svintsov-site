// Navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    menu.style.display = expanded ? 'none' : 'flex';
  });
}

// Theme toggle with localStorage
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  const CURRENT = localStorage.getItem('theme') || 'auto';
  applyTheme(CURRENT);
  themeToggle.addEventListener('click', () => {
    const next = cycleTheme(localStorage.getItem('theme') || 'auto');
    localStorage.setItem('theme', next);
    applyTheme(next);
    themeToggle.setAttribute('aria-pressed', String(next !== 'auto'));
    themeToggle.textContent = next === 'dark' ? 'Світла тема' : (next === 'light' ? 'Темна тема' : 'Тема');
  });
}

function applyTheme(mode){
  document.documentElement.dataset.theme = mode;
  if (mode === 'dark') document.documentElement.classList.add('dark');
  else document.documentElement.classList.remove('dark');
}
function cycleTheme(mode){
  return mode === 'auto' ? 'dark' : (mode === 'dark' ? 'light' : 'auto');
}

// Cookie banner
const cookieBanner = document.querySelector('.cookie');
const cookieKey = 'cookie-consent';
if (cookieBanner && !localStorage.getItem(cookieKey)) {
  cookieBanner.hidden = false;
  cookieBanner.querySelector('[data-cookie="accept"]').addEventListener('click', ()=>{
    localStorage.setItem(cookieKey, 'accepted');
    cookieBanner.hidden = true;
  });
  cookieBanner.querySelector('[data-cookie="decline"]').addEventListener('click', ()=>{
    localStorage.setItem(cookieKey, 'declined');
    cookieBanner.hidden = true;
  });
}

// Contact form: fallback to mailto
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name'); const email = data.get('email'); const msg = data.get('message');
    const to = form.dataset.mailto || 'example@example.com';
    const subject = encodeURIComponent('Запит на консультацію від ' + name);
    const body = encodeURIComponent('Ім’я: ' + name + '\nEmail: ' + email + '\n\nПовідомлення:\n' + msg);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}

// Shrink header on scroll (cosmetic)
const header = document.querySelector('.site-header');
document.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (!header) return;
  header.dataset.scrolled = String(y > 24);
});
