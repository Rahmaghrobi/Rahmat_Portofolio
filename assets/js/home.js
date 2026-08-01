
(() => {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const grid = document.querySelector('[data-project-grid]');
  const filters = document.querySelector('[data-project-filters]');
  const typeTarget = document.querySelector('[data-typewriter]');

  const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
  const projectCard = (project) => `
    <article class="project-card reveal" data-tags="${escapeHtml(project.tags.join('|'))}">
      <a href="project.html?slug=${encodeURIComponent(project.slug)}" aria-label="View ${escapeHtml(project.title)}">
        <img class="project-cover" src="assets/images/covers/${encodeURIComponent(project.slug)}.svg" alt="" width="420" height="280" loading="lazy">
      </a>
      <div class="project-body">
        <span class="project-status">${escapeHtml(project.status)}</span>
        <h3 class="project-title"><a href="project.html?slug=${encodeURIComponent(project.slug)}">${escapeHtml(project.title)}</a></h3>
        <p class="project-summary">${escapeHtml(project.summary)}</p>
        <ul class="tag-list" aria-label="Project categories">${project.tags.slice(0, 3).map((tag) => `<li class="tag">${escapeHtml(tag)}</li>`).join('')}</ul>
        <a class="card-link" href="project.html?slug=${encodeURIComponent(project.slug)}">View case study <span aria-hidden="true">→</span></a>
      </div>
    </article>`;

  if (grid) {
    grid.innerHTML = projects.map(projectCard).join('');
    const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: .08 });
    grid.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));
  }

  filters?.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    filters.querySelectorAll('button').forEach((item) => item.classList.toggle('active', item === button));
    const selected = button.dataset.filter;
    grid?.querySelectorAll('.project-card').forEach((card) => {
      const matches = selected === 'All' || card.dataset.tags.split('|').includes(selected);
      card.hidden = !matches;
    });
  });

  if (typeTarget && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const phrases = ['optical sensing systems', 'machine learning models', 'computer vision pipelines', 'IoT monitoring solutions'];
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    const tick = () => {
      const phrase = phrases[phraseIndex];
      charIndex += deleting ? -1 : 1;
      typeTarget.textContent = phrase.slice(0, charIndex);
      let delay = deleting ? 34 : 62;
      if (!deleting && charIndex === phrase.length) { deleting = true; delay = 1750; }
      else if (deleting && charIndex === 0) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; delay = 280; }
      window.setTimeout(tick, delay);
    };
    tick();
  } else if (typeTarget) {
    typeTarget.textContent = 'optical sensing systems';
  }
})();
