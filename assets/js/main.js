/* =========================================================
   VASTAR TECH SINGAPORE — Main JavaScript
   ========================================================= */

'use strict';

// ── Navbar scroll behaviour ───────────────────────────────
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = y;
}, { passive: true });

// ── Mobile hamburger ──────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('nav-menu');

hamburger?.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Close nav on outside click
document.addEventListener('click', e => {
  if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

// ── Smooth scroll for anchor links ───────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 16;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── Back to top ───────────────────────────────────────────
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  backToTop?.classList.toggle('visible', window.scrollY > 500);
}, { passive: true });

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Scroll reveal ─────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

// Attach reveal to main sections and cards
const revealTargets = [
  '.product-card',
  '.feature-card',
  '.testimonial-card',
  '.channel-card',
  '.pillar',
  '.fact-card',
  '.about__registration',
  '.portfolio-card',
  '.about__motto',
  '.section-header',
];
document.querySelectorAll(revealTargets.join(',')).forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  revealObserver.observe(el);
});

// ── Active nav link highlighting ──────────────────────────
const sections = document.querySelectorAll('main section[id]');
const navLinks  = document.querySelectorAll('.nav-link:not(.nav-link--cta)');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// ── Contact form ──────────────────────────────────────────
const form = document.getElementById('contact-form');

form?.addEventListener('submit', async e => {
  e.preventDefault();

  const btn     = form.querySelector('button[type="submit"]');
  const inputs  = form.querySelectorAll('input, select, textarea');

  // Basic validation
  let valid = true;
  inputs.forEach(input => {
    if (input.required && !input.value.trim()) {
      input.style.borderColor = '#ef4444';
      valid = false;
    } else {
      input.style.borderColor = '';
    }
  });

  if (!valid) {
    shakeForm(form);
    return;
  }

  // Simulate submission (replace with real endpoint)
  btn.classList.add('loading');
  btn.disabled = true;

  await new Promise(r => setTimeout(r, 1400));

  btn.classList.remove('loading');
  btn.disabled = false;

  showFormSuccess(form);
});

function shakeForm(el) {
  el.style.animation = 'shake 0.4s ease';
  el.addEventListener('animationend', () => { el.style.animation = ''; }, { once: true });
}

function showFormSuccess(formEl) {
  const success = document.createElement('div');
  success.className = 'form-success';
  success.setAttribute('role', 'status');
  success.innerHTML = `
    <div class="form-success__icon" aria-hidden="true">✓</div>
    <strong>Message sent!</strong>
    <p>Thank you for reaching out. We'll get back to you within 1 business day.</p>
  `;
  formEl.replaceWith(success);
  success.scrollIntoView({ behavior: 'smooth', block: 'center' });

  // Inject success styles if not already present
  if (!document.getElementById('form-success-style')) {
    const style = document.createElement('style');
    style.id = 'form-success-style';
    style.textContent = `
      .form-success {
        background: rgba(34,197,94,0.08);
        border: 1.5px solid rgba(34,197,94,0.3);
        border-radius: 16px;
        padding: 48px 40px;
        text-align: center;
        color: white;
        animation: fadeSlideIn 0.5s ease;
      }
      .form-success__icon {
        width: 56px; height: 56px;
        background: rgba(34,197,94,0.15);
        border: 2px solid #22c55e;
        border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        font-size: 1.5rem; color: #22c55e;
        margin: 0 auto 20px;
      }
      .form-success strong { font-size: 1.3rem; display: block; margin-bottom: 8px; }
      .form-success p { color: rgba(255,255,255,0.55); font-size: 0.9rem; }
      @keyframes fadeSlideIn {
        from { opacity: 0; transform: translateY(20px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20%, 60%  { transform: translateX(-6px); }
        40%, 80%  { transform: translateX(6px); }
      }
    `;
    document.head.appendChild(style);
  }
}

// ── Active nav link style injection ──────────────────────
(function injectNavActiveStyle() {
  const style = document.createElement('style');
  style.textContent = `.nav-link.active { color: var(--orange) !important; }`;
  document.head.appendChild(style);
})();

// ── Prefers reduced motion ────────────────────────────────
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.reveal').forEach(el => {
    el.classList.add('visible');
    el.style.transitionDelay = '0s';
  });
}
