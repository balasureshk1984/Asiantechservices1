(() => {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('#navMenu');
  const yearEl = document.querySelector('#year');

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const setMenuOpen = (open) => {
    if (!navToggle || !navMenu) return;
    navMenu.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const open = !navMenu.classList.contains('is-open');
      setMenuOpen(open);
    });

    navMenu.addEventListener('click', (e) => {
      const target = e.target;
      if (target instanceof HTMLElement && target.matches('a[href^="#"]')) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('click', (e) => {
      const t = e.target;
      if (!(t instanceof Node)) return;
      if (!navMenu.contains(t) && !navToggle.contains(t)) setMenuOpen(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    });
  }

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = Array.from(document.querySelectorAll('.reveal'));

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14 }
    );

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const setActiveLink = () => {
    const links = Array.from(document.querySelectorAll('.nav-menu a.nav-link'));
    const sections = links
      .map((a) => {
        const href = a.getAttribute('href') || '';
        const id = href.startsWith('#') ? href.slice(1) : '';
        const el = id ? document.getElementById(id) : null;
        return { a, el };
      })
      .filter((x) => x.el);

    const y = window.scrollY || window.pageYOffset;
    let current = sections[0]?.a;

    for (const { a, el } of sections) {
      const top = el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset);
      if (top - 120 <= y) current = a;
    }

    links.forEach((a) => a.classList.remove('is-active'));
    if (current) current.classList.add('is-active');
  };

  const onScroll = () => {
    setActiveLink();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  setActiveLink();
})();
