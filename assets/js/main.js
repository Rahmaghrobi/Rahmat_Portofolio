window.PortfolioUI = (() => {
  const ICON_DIRECTORY = 'assets/icons/projects/';
  const FALLBACK_ICON = 'vision.svg';

  const escapeHtml = (value) => String(value ?? '').replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[char]));

  const iconFilename = (value) => {
    const filename = String(value || FALLBACK_ICON).trim();
    return /^[a-z0-9][a-z0-9._-]*\.svg$/i.test(filename) ? filename : FALLBACK_ICON;
  };

  const projectMark = (project, large = false) => {
    const iconPath = `${ICON_DIRECTORY}${iconFilename(project.icon)}`;

    return `
      <div class="project-mark${large ? ' project-mark-large' : ''}" aria-hidden="true">
        <div class="project-mark-meta"><span>${escapeHtml(project.code)}</span><span>${escapeHtml(project.duration)}</span></div>
        <span class="project-mark-icon-frame">
          <img
            class="project-mark-icon"
            src="${escapeHtml(iconPath)}"
            alt=""
            decoding="async"
          >
        </span>
        <div class="project-mark-footer"><span>${escapeHtml(project.tags?.[0] || 'Engineering')}</span><span>${escapeHtml(project.status)}</span></div>
      </div>`;
  };

  return { projectMark };
})();

// External SVG files are rendered as normal images rather than CSS masks.
// This is more reliable in local previews, GitHub Pages, Safari, and Chromium.
document.addEventListener('error', (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.classList.contains('project-mark-icon')) return;
  if (image.dataset.fallbackApplied === 'true') return;
  image.dataset.fallbackApplied = 'true';
  image.src = 'assets/icons/projects/fallback.svg';
}, true);

(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('[data-theme-toggle]');
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.progress-bar');
  const menuButton = document.querySelector('[data-menu-toggle]');
  const navLinks = document.querySelector('.nav-links');
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  const updateThemeLabel = () => {
    if (!themeButton) return;
    const isLight = root.dataset.theme === 'light';
    themeButton.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    themeButton.setAttribute('title', isLight ? 'Use dark theme' : 'Use light theme');
  };

  themeButton?.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = nextTheme;
    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch (_) {
      // Theme still works for this session when storage is unavailable.
    }
    updateThemeLabel();
  });
  updateThemeLabel();

  let scrollFrame = 0;
  const updateScrollUi = () => {
    scrollFrame = 0;
    const scrollY = window.scrollY;
    header?.classList.toggle('scrolled', scrollY > 10);

    if (progress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const scale = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      progress.style.transform = `scaleX(${scale})`;
    }
  };

  const queueScrollUi = () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(updateScrollUi);
  };

  window.addEventListener('scroll', queueScrollUi, { passive: true });
  window.addEventListener('resize', queueScrollUi, { passive: true });
  updateScrollUi();

  const closeNavigation = () => {
    navLinks?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  };

  menuButton?.addEventListener('click', () => {
    const isOpen = navLinks?.classList.toggle('open') ?? false;
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navLinks?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNavigation));

  document.addEventListener('click', (event) => {
    if (!navLinks?.classList.contains('open')) return;
    if (navLinks.contains(event.target) || menuButton?.contains(event.target)) return;
    closeNavigation();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks?.classList.contains('open')) {
      closeNavigation();
      menuButton?.focus();
    }
  });

  const revealNodes = [...document.querySelectorAll('.reveal')];
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach((node) => node.classList.add('visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    revealNodes.forEach((node) => observer.observe(node));
  }

  const year = document.querySelector('[data-current-year]');
  if (year) year.textContent = String(new Date().getFullYear());

  const modal = document.querySelector('[data-image-modal]');
  const modalImage = modal?.querySelector('img');
  const modalCaption = modal?.querySelector('[data-modal-caption]');
  const modalClose = modal?.querySelector('[data-modal-close]');
  let modalTrigger = null;

  const closeModal = () => {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    modalTrigger?.focus?.();
    modalTrigger = null;
  };

  const openModal = (trigger) => {
    if (!modal || !modalImage) return;
    const sourceImage = trigger instanceof HTMLImageElement ? trigger : trigger.querySelector('img');
    if (!sourceImage) return;
    modalTrigger = trigger;
    modalImage.src = sourceImage.currentSrc || sourceImage.getAttribute('src') || '';
    modalImage.alt = sourceImage.getAttribute('alt') || '';
    if (modalCaption) modalCaption.textContent = trigger.dataset.caption || sourceImage.dataset.caption || sourceImage.alt || '';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  };

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-enlarge]');
    if (trigger) {
      openModal(trigger);
      return;
    }
    if (event.target === modal || event.target.closest('[data-modal-close]')) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
})();
