// fikua.com: small progressive enhancements. The page works fully without this file.
(function () {
  'use strict';

  const nav = document.getElementById('nav');

  // Header border once the page scrolls.
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Generic disclosure: a button that opens a panel; closes on outside click and Escape.
  function disclosure(button, container, openClass) {
    if (!button || !container) return;
    const set = (open) => {
      container.classList.toggle(openClass, open);
      button.setAttribute('aria-expanded', String(open));
    };
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      set(!container.classList.contains(openClass));
    });
    document.addEventListener('click', (e) => {
      if (!container.contains(e.target)) set(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && container.classList.contains(openClass)) {
        set(false);
        button.focus();
      }
    });
    return set;
  }

  // Language dropdown.
  const langBtn = document.querySelector('.lang-btn');
  disclosure(langBtn, langBtn && langBtn.closest('.lang-switcher'), 'is-open');

  // Phone menu: closes when a link inside it is followed.
  const menuBtn = document.querySelector('.menu-btn');
  const setMenu = disclosure(menuBtn, nav, 'is-open');
  if (setMenu) {
    for (const a of document.querySelectorAll('.menu-panel a')) {
      a.addEventListener('click', () => setMenu(false));
    }
  }
})();
