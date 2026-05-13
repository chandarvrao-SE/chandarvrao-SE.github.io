/* =========================================================
   Chandar V Rao — Portfolio JavaScript
   Cursor spotlight, scroll progress, card tilt, smooth scroll
   ========================================================= */

(function() {
  'use strict';

  // ============= Cursor spotlight =============
  const spotlight = document.getElementById('spotlight');
  let spotlightActive = false;
  let mouseX = 0, mouseY = 0;
  let rafId = null;

  function updateSpotlight() {
    if (spotlight) {
      spotlight.style.transform = `translate(${mouseX - 300}px, ${mouseY - 300}px)`;
    }
    rafId = null;
  }

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!spotlightActive && spotlight) {
      spotlight.classList.add('active');
      spotlightActive = true;
    }
    if (!rafId) rafId = requestAnimationFrame(updateSpotlight);
  });

  document.addEventListener('mouseleave', () => {
    if (spotlight) {
      spotlight.classList.remove('active');
      spotlightActive = false;
    }
  });

  // ============= Scroll progress bar =============
  const progress = document.getElementById('scrollProgress');

  function updateScroll() {
    if (!progress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progress.style.width = pct + '%';
  }

  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  // ============= Smooth scroll for anchor links =============
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const pos = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: pos, behavior: 'smooth' });
      }
    });
  });

  // ============= Project card hover spotlight =============
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', x + '%');
      card.style.setProperty('--mouse-y', y + '%');
    });
  });

  // ============= Intersection reveal animations =============
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.section, .project, .job, .cred').forEach(el => {
    observer.observe(el);
  });

  // ============= Nav active section highlighting =============
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function highlightNav() {
    const scrollPos = window.scrollY + 200;
    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) {
        if (scrollPos >= top && scrollPos < bottom) {
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });

  // ============= Console signature =============
  console.log(
    '%cChandar V Rao',
    'font-family: serif; font-size: 32px; font-style: italic; color: #C8A45D;'
  );
  console.log(
    '%cSoftware Engineer · chandarvrao@gmail.com\n%cgithub.com/chandarvrao-SE',
    'font-family: monospace; color: #c8c4ba; font-size: 12px;',
    'font-family: monospace; color: #8a857c; font-size: 11px;'
  );

})();
