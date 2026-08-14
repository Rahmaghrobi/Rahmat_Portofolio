(() => {
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const grid = document.querySelector('[data-project-grid]');
  const filters = document.querySelector('[data-project-filters]');
  const emptyState = document.querySelector('[data-project-empty]');

  const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[char]));

  const projectCard = (project) => `
    <article class="project-card reveal" data-tags="${escapeHtml(project.tags.join('|'))}">
      <a class="project-mark-link" href="project.html?slug=${encodeURIComponent(project.slug)}" aria-label="Open ${escapeHtml(project.title)} case study">
        ${window.PortfolioUI.projectMark(project)}
      </a>
      <div class="project-body">
        <span class="project-status">${escapeHtml(project.status)}</span>
        <h3 class="project-title"><a href="project.html?slug=${encodeURIComponent(project.slug)}">${escapeHtml(project.title)}</a></h3>
        <p class="project-summary">${escapeHtml(project.summary)}</p>
        <ul class="tag-list" aria-label="Project categories">
          ${project.tags.slice(0, 3).map((tag) => `<li class="tag">${escapeHtml(tag)}</li>`).join('')}
        </ul>
        <a class="card-link" href="project.html?slug=${encodeURIComponent(project.slug)}">Read case study <span aria-hidden="true">→</span></a>
      </div>
    </article>`;

  const revealItems = (items) => {
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });

    items.forEach((item) => observer.observe(item));
  };

  const updateEmptyState = () => {
    if (!grid || !emptyState) return;
    const hasVisibleProject = [...grid.querySelectorAll('.project-card')].some((card) => !card.hidden);
    emptyState.hidden = hasVisibleProject;
  };

  if (grid) {
    grid.innerHTML = projects.map(projectCard).join('');
    revealItems([...grid.querySelectorAll('.reveal')]);
    updateEmptyState();
  }

  filters?.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (!button || !grid) return;

    filters.querySelectorAll('button[data-filter]').forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });

    const selected = button.dataset.filter || 'All';
    grid.querySelectorAll('.project-card').forEach((card) => {
      const tags = (card.dataset.tags || '').split('|');
      card.hidden = selected !== 'All' && !tags.includes(selected);
    });
    updateEmptyState();
  });

  filters?.querySelectorAll('button[data-filter]').forEach((button, index) => {
    button.setAttribute('aria-pressed', String(index === 0));
  });
})();
