/* =========================================================
   DOSSIER PORTFOLIO — interactivity
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Footer year ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Mobile menu toggle ---- */
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Active tab highlighting on scroll ---- */
  const sections = document.querySelectorAll('.page');
  const railTabs = document.querySelectorAll('.rail-tab');
  const mobileLinks = document.querySelectorAll('.mobile-menu a');

  const setActive = (id) => {
    railTabs.forEach(tab => {
      tab.classList.toggle('active', tab.dataset.tab === id);
    });
    mobileLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.tab === id);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActive(entry.target.id);
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(section => observer.observe(section));

  /* ---- Scroll-reveal for content blocks ---- */
  const revealTargets = document.querySelectorAll(
    '.about-grid, .project-card, .ledger, .contact-grid, .home-copy, .home-photo'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---- Contact form: opens the user's email client ----
     Replace YOUR_EMAIL@example.com with your real address.
     For an actual working form (no email client), you would
     connect this to a service like Formspree instead. */
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  const YOUR_EMAIL = 'jcbaldos06@gmail.com';

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);

      window.location.href = `mailto:${YOUR_EMAIL}?subject=${subject}&body=${body}`;

      if (formNote) {
        formNote.textContent = 'Opening your email client…';
      }
    });
  }

});
