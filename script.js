/* ==========================================================================
   ARCHANA VHANDRE — PORTFOLIO SCRIPTS
   Vanilla JavaScript only. Organized into small, reusable functions.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initThemeToggle();
  initNavbar();
  initScrollProgress();
  initCursorGlow();
  initHeroParticles();
  initScrollReveal();
  initCounters();
  initProgressBars();
  initProjectFilters();
  initProjectSearch();
  initProjectModal();
  initBackToTop();
  initRippleButtons();
});

/* --------------------------------------------------------------------------
   LOADER — typing effect + letter-by-letter name reveal, plays once
   -------------------------------------------------------------------------- */
function initLoader() {
  const loader = document.getElementById('loader');
  const typingEl = document.getElementById('loaderTyping');
  const nameLines = document.querySelectorAll('.loader__name-line');
  if (!loader || !typingEl) return;

  // Skip repeat plays within the same browser session (per tab)
  const alreadyPlayed = sessionStorage.getItem('loaderPlayed');
  if (alreadyPlayed) {
    loader.classList.add('hide');
    document.body.classList.remove('no-scroll');
    return;
  }

  document.body.classList.add('no-scroll');

  const message = 'Hello,\nWelcome to my Portfolio';
  let i = 0;

  function typeChar() {
    if (i <= message.length) {
      typingEl.textContent = message.slice(0, i);
      i++;
      setTimeout(typeChar, 38);
    } else {
      setTimeout(revealName, 400);
    }
  }

  function revealName() {
    nameLines.forEach((line, idx) => {
      line.textContent = line.dataset.word;
      setTimeout(() => line.classList.add('reveal'), idx * 300);
    });
    setTimeout(finishLoader, 1600);
  }

  function finishLoader() {
    loader.classList.add('hide');
    document.body.classList.remove('no-scroll');
    sessionStorage.setItem('loaderPlayed', 'true');
  }

  typeChar();

  // Safety fallback: never let the loader block the site longer than ~5.5s
  setTimeout(finishLoader, 5500);
}

/* --------------------------------------------------------------------------
   THEME TOGGLE — dark (default) / light, persisted in localStorage
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const saved = localStorage.getItem('portfolio-theme');

  if (saved === 'light') root.setAttribute('data-theme', 'light');

  toggle?.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    if (isLight) {
      root.removeAttribute('data-theme');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.setAttribute('data-theme', 'light');
      localStorage.setItem('portfolio-theme', 'light');
    }
  });
}

/* --------------------------------------------------------------------------
   NAVBAR — scroll darkening, active link indicator, mobile menu
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelectorAll('[data-nav]');
  const sections = document.querySelectorAll('main section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  navToggle?.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('mobile-open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('mobile-open');
      navToggle?.classList.remove('open');
    });
  });

  // Active link on scroll via IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(section => observer.observe(section));
}

/* --------------------------------------------------------------------------
   SCROLL PROGRESS BAR
   -------------------------------------------------------------------------- */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const percent = height > 0 ? (scrollTop / height) * 100 : 0;
    bar.style.width = `${percent}%`;
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   CURSOR GLOW — subtle ambient light following the mouse (desktop only)
   -------------------------------------------------------------------------- */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  window.addEventListener('mousemove', (e) => {
    glow.style.opacity = '1';
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });
  window.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
}

/* --------------------------------------------------------------------------
   HERO FLOATING PARTICLES — generated dynamically
   -------------------------------------------------------------------------- */
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const count = window.innerWidth < 640 ? 12 : 24;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    p.style.left = `${Math.random() * 100}%`;
    p.style.bottom = `${Math.random() * 20}%`;
    p.style.animationDuration = `${8 + Math.random() * 10}s`;
    p.style.animationDelay = `${Math.random() * 10}s`;
    container.appendChild(p);
  }
}

/* --------------------------------------------------------------------------
   SCROLL REVEAL — fade-up / fade-left / fade-right on entry
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(item => observer.observe(item));
}

/* --------------------------------------------------------------------------
   COUNTER ANIMATION — animates numeric badges when they enter view
   -------------------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.counter, 10) || 0;
      let current = 0;
      const step = Math.max(1, Math.round(target / 40));

      const tick = () => {
        current = Math.min(current + step, target);
        el.textContent = `${current}+`;
        if (current < target) requestAnimationFrame(tick);
      };
      tick();
      observer.unobserve(el);
    });
  }, { threshold: 0.6 });

  counters.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   SKILL PROGRESS BARS — animate width when scrolled into view
   -------------------------------------------------------------------------- */
function initProgressBars() {
  const bars = document.querySelectorAll('.progress__bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = `${bar.dataset.progress}%`;
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.4 });

  bars.forEach(bar => observer.observe(bar));
}

/* --------------------------------------------------------------------------
   PROJECT FILTERS — All / Web / Java / PHP / Frontend
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const categories = card.dataset.category.split(' ');
        const show = filter === 'all' || categories.includes(filter);
        card.style.display = show ? '' : 'none';
      });
      updateEmptyState();
    });
  });
}

/* --------------------------------------------------------------------------
   PROJECT SEARCH — live filter by title/description text
   -------------------------------------------------------------------------- */
function initProjectSearch() {
  const input = document.getElementById('projectSearch');
  const cards = document.querySelectorAll('.project-card');
  if (!input) return;

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? '' : 'none';
    });
    updateEmptyState();
  });
}

function updateEmptyState() {
  const cards = document.querySelectorAll('.project-card');
  const empty = document.getElementById('projectsEmpty');
  if (!empty) return;
  const anyVisible = Array.from(cards).some(c => c.style.display !== 'none');
  empty.hidden = anyVisible;
}

/* --------------------------------------------------------------------------
   PROJECT DETAILS MODAL
   -------------------------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const title = document.getElementById('modalTitle');
  const desc = document.getElementById('modalDesc');
  const techWrap = document.getElementById('modalTech');
  const buttons = document.querySelectorAll('[data-view-details]');
  if (!modal) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.project-card');
      const cardTitle = card.querySelector('h3').textContent;
      const cardDesc = card.querySelector('p').textContent;
      const badges = card.querySelectorAll('.tech-badge');

      title.textContent = cardTitle;
      desc.textContent = cardDesc;
      techWrap.innerHTML = '';
      badges.forEach(b => {
        const span = document.createElement('span');
        span.className = 'tech-badge';
        span.textContent = b.textContent;
        techWrap.appendChild(span);
      });

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(el => {
    el.addEventListener('click', closeModal);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }
}

/* --------------------------------------------------------------------------
   BACK TO TOP BUTTON
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   RIPPLE EFFECT ON BUTTONS
   -------------------------------------------------------------------------- */
function initRippleButtons() {
  document.querySelectorAll('.btn--ripple').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });
}
