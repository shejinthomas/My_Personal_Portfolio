// Mobile navigation toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Header scroll effect
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('header--scrolled', window.scrollY > 20);
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

const observerNav = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.querySelectorAll('a').forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach((section) => observerNav.observe(section));

// Scroll reveal animations
const revealElements = document.querySelectorAll(
  '.section__header, .about__grid, .skills__grid, .experience__list, .projects__grid, .education__grid, .contact__inner'
);

revealElements.forEach((el) => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// Dynamic year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Shooting star every 5 seconds
const starsLayer = document.getElementById('starsLayer');
const SHOOTING_STAR_INTERVAL = 5000;

function spawnShootingStar() {
  if (!starsLayer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const star = document.createElement('span');
  star.className = 'shooting-star';

  const startX = Math.random() * 25 + 5;
  const startY = Math.random() * 25 + 65;

  star.style.left = `${startX}%`;
  star.style.top = `${startY}%`;

  starsLayer.appendChild(star);

  star.addEventListener('animationend', () => star.remove(), { once: true });
}

spawnShootingStar();
setInterval(spawnShootingStar, SHOOTING_STAR_INTERVAL);
