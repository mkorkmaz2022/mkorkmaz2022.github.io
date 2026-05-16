const toggle = document.getElementById('langToggle');
let lang = 'en';

function applyLang(l) {
  document.documentElement.setAttribute('data-lang', l);
  document.querySelectorAll('[data-tr][data-en]').forEach(el => {
    el.textContent = el.getAttribute(`data-${l}`);
  });
  toggle.textContent = l === 'en' ? 'TR' : 'EN';
}

toggle.addEventListener('click', () => {
  lang = lang === 'en' ? 'tr' : 'en';
  applyLang(lang);
});

// active nav highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--text)' : '';
  });
}, { passive: true });
