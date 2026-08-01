
(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('[data-theme-toggle]');
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.progress-bar');
  const menuButton = document.querySelector('[data-menu-toggle]');
  const navLinks = document.querySelector('.nav-links');

  const updateThemeLabel = () => {
    if (!themeButton) return;
    const isLight = root.dataset.theme === 'light';
    themeButton.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    themeButton.setAttribute('title', isLight ? 'Dark theme' : 'Light theme');
  };

  themeButton?.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    localStorage.setItem('portfolio-theme', next);
    updateThemeLabel();
  });
  updateThemeLabel();

  const handleScroll = () => {
    const scrollY = window.scrollY;
    header?.classList.toggle('scrolled', scrollY > 10);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  menuButton?.addEventListener('click', () => {
    const isOpen = navLinks?.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });
  navLinks?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));

  document.addEventListener('click', (event) => {
    if (!navLinks?.classList.contains('open')) return;
    if (navLinks.contains(event.target) || menuButton?.contains(event.target)) return;
    navLinks.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((node) => observer.observe(node));

  const year = document.querySelector('[data-current-year]');
  if (year) year.textContent = String(new Date().getFullYear());

  const modal = document.querySelector('[data-image-modal]');
  const modalImage = modal?.querySelector('img');
  const modalCaption = modal?.querySelector('[data-modal-caption]');
  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-enlarge]');
    if (!trigger || !modal || !modalImage) return;
    modalImage.src = trigger.getAttribute('src');
    modalImage.alt = trigger.getAttribute('alt') || '';
    if (modalCaption) modalCaption.textContent = trigger.dataset.caption || trigger.alt || '';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
  modal?.addEventListener('click', (event) => {
    if (event.target === modal || event.target.closest('[data-modal-close]')) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
})();
