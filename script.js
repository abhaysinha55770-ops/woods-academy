 // HAMBURGER MENU
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.nav');

if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

// SMOOTH SCROLL (ONLY FOR SAME-PAGE # LINKS)
const navLinks = document.querySelectorAll('.nav a');

navLinks.forEach(link => {
  const hash = link.getAttribute('href');

  if (hash && hash.startsWith('#')) {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
});
