/* ============================================================
   PORTFOLIO EMMANUEL — script
   Trois responsabilités :
   1. Menu mobile (hamburger)
   2. Apparition douce des blocs au scroll
   3. Dessin progressif du "fil" signature au scroll
   Pas de dépendance externe.
   ============================================================ */

/* NUMÉRO WHATSAPP : à renseigner ici, une seule fois, au format
   international (indicatif du pays compris). Tant qu'il est vide,
   les liens des offres ouvrent un email à la place. */
const WHATSAPP_NUMBER = '+237 697387759';

document.addEventListener('DOMContentLoaded', () => {
  initWhatsAppLinks();
  initMobileMenu();
  initScrollReveal();
  initThread();
  document.getElementById('year').textContent = new Date().getFullYear();
});

/* Chaque offre ouvre WhatsApp avec le message de son attribut data-whatsapp. */
function initWhatsAppLinks() {
  const number = WHATSAPP_NUMBER.replace(/\D/g, '');
  if (!number) return;

  document.querySelectorAll('[data-whatsapp]').forEach(link => {
    link.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(link.dataset.whatsapp);
    link.target = '_blank';
    link.rel = 'noopener';
  });
}

function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav-menu');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Ouvrir le menu');
    });
  });
}

function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.about-inner, .skill-card, .project-card, .timeline-item, .contact-inner'
  );
  targets.forEach(el => el.classList.add('reveal'));

  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(el => observer.observe(el));
}

/* Dessine le fil SVG au fur et à mesure du scroll de la page.
   On calcule la progression (0 à 1) et on l'applique au
   stroke-dashoffset du tracé. */
function initThread() {
  const path = document.getElementById('thread');
  if (!path) return;

  const length = 4200; // doit correspondre à stroke-dasharray dans le CSS
  path.style.strokeDasharray = length;

  function update() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
    path.style.strokeDashoffset = String(length - length * progress);
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}