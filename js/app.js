/* =========================================================
   PORTFOLIO — Main JavaScript
   Vanilla JS, no dependencies
   ========================================================= */

(function () {
  'use strict';

  /* ---------- DOM References ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const navbar       = $('#navbar');
  const hamburger    = $('#hamburger');
  const navMenu      = $('#navMenu');
  const themeToggle  = $('#themeToggle');
  const backToTop    = $('#backToTop');
  const navLinks     = $$('.navbar__link');
  const filterBtns   = $$('.filter-btn');
  const projectCards = $$('.project-card');
  const statValues   = $$('.stat-card__value[data-count]');
  const typedEl      = $('#typedText');

  /* ==========================================================
     1. DARK / LIGHT THEME TOGGLE
     ========================================================== */
  const THEME_KEY = 'portfolio-theme';

  /** Apply saved theme or respect system preference */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) {
      document.documentElement.setAttribute('data-theme', saved);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
  }

  initTheme();
  themeToggle.addEventListener('click', toggleTheme);

  // Listen for system theme changes when no explicit preference saved
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem(THEME_KEY)) {
      document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
  });

  /* ==========================================================
     2. NAVBAR — Hide on scroll down, show on scroll up
     ========================================================== */
  let lastScroll = 0;

  function handleNavScroll() {
    const currentScroll = window.scrollY;

    // Add shadow after scrolling a bit
    navbar.classList.toggle('navbar--scrolled', currentScroll > 50);

    // Hide/show on scroll direction
    if (currentScroll > lastScroll && currentScroll > 200) {
      navbar.classList.add('navbar--hidden');
    } else {
      navbar.classList.remove('navbar--hidden');
    }

    lastScroll = currentScroll;
  }

  /* ==========================================================
     3. ACTIVE NAV LINK — based on visible section
     ========================================================== */
  const sections = $$('section[id]');

  function updateActiveLink() {
    const scrollPos = window.scrollY + 150;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('data-section') === id);
        });
      }
    });
  }

  /* ==========================================================
     4. BACK TO TOP
     ========================================================== */
  function handleBackToTop() {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Combined scroll handler (one listener) ---------- */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleNavScroll();
        updateActiveLink();
        handleBackToTop();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  /* ==========================================================
     5. MOBILE MENU
     ========================================================== */
  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open') &&
        !navMenu.contains(e.target) &&
        !hamburger.contains(e.target)) {
      navMenu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  /* ==========================================================
     6. TYPING ANIMATION (Hero subtitle)
     ========================================================== */
  const typedStrings = [
    'Network Engineer',
    'IT Support Specialist',
    'System Administrator',
    'Cybersecurity Enthusiast',
    'TJKT — SMKN 13 Bandung',
  ];

  let stringIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeWriter() {
    const current = typedStrings[stringIndex];

    if (isDeleting) {
      typedEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typedEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      delay = 2000; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      stringIndex = (stringIndex + 1) % typedStrings.length;
      delay = 500;
    }

    setTimeout(typeWriter, delay);
  }

  typeWriter();

  /* ==========================================================
     7. SCROLL REVEAL ANIMATION (IntersectionObserver)
     ========================================================== */
  const revealElements = $$('.animate-on-scroll');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target); // Animate once
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    // Fallback: show everything immediately
    revealElements.forEach((el) => el.classList.add('in-view'));
  }

  /* ==========================================================
     8. COUNTER ANIMATION (About stats)
     ========================================================== */
  function animateCounters() {
    statValues.forEach((el) => {
      const target = parseInt(el.getAttribute('data-count'), 10);
      const duration = 1500;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = target;
          // Add "+" for large numbers
          if (target >= 100) el.textContent = target + '+';
        }
      }

      requestAnimationFrame(update);
    });
  }

  // Trigger counter animation when about section is visible
  const aboutSection = $('#about');
  if (aboutSection && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    counterObserver.observe(aboutSection);
  }

  /* ==========================================================
     9. PORTFOLIO FILTER
     ========================================================== */
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        if (filter === 'all') {
          card.classList.remove('hidden');
        } else {
          const categories = card.getAttribute('data-category') || '';
          card.classList.toggle('hidden', !categories.includes(filter));
        }
      });
    });
  });

  /* ==========================================================
     10. CONTACT FORM — Basic client-side handling
     ========================================================== */
  const contactForm = $('#contactForm');

  contactForm.addEventListener('submit', (e) => {
    // If using Formspree, let it handle submission.
    // If you want custom handling, uncomment the block below
    // and set e.preventDefault().

    /*
    e.preventDefault();

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // Basic validation
    if (!data.name || !data.email || !data.message) {
      alert('Mohon lengkapi semua field yang wajib diisi.');
      return;
    }

    // You could use fetch() to send to your own endpoint:
    // fetch('https://your-api.com/contact', { method: 'POST', body: JSON.stringify(data) })

    alert('Pesan berhasil dikirim! Terima kasih.');
    contactForm.reset();
    */
  });

  /* ==========================================================
     11. SMOOTH SCROLL for anchor links (fallback)
     ========================================================== */
  $$('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

})();
