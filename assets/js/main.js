(function () {
  'use strict';

  const root = document.documentElement;
  // The initial theme is applied inline in <head> (before first paint) to
  // avoid a flash of the wrong theme. Here we only handle the toggle.

  const toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }

  // Language dropdown — works on touch (hover/:focus-within alone do not).
  const langBtn = document.querySelector('.lang-btn');
  const langSwitcher = langBtn && langBtn.closest('.lang-switcher');
  if (langBtn && langSwitcher) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = langSwitcher.classList.toggle('is-open');
      langBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', () => {
      langSwitcher.classList.remove('is-open');
      langBtn.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        langSwitcher.classList.remove('is-open');
        langBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll reveal — sections rise as they enter the viewport.
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window && !reduceMotion) {
    root.classList.add('js-reveal');
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach((el) => io.observe(el));
  }

  // Interactive compass-star — spokes lean toward the cursor.
  const star = document.querySelector('.hero-star svg');
  const hero = document.querySelector('.hero');
  if (star && hero && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    let raf = null;
    hero.addEventListener('mousemove', (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;   // -0.5..0.5
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        star.style.transform =
          'rotate(' + (dx * 14).toFixed(2) + 'deg) translate(' +
          (dx * 16).toFixed(1) + 'px,' + (dy * 16).toFixed(1) + 'px)';
        raf = null;
      });
    });
    hero.addEventListener('mouseleave', () => {
      star.style.transform = '';
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
