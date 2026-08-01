
(() => {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const project = projects.find((item) => item.slug === slug);
  const mount = document.querySelector('[data-project-page]');
  const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));

  if (!mount || !project) {
    if (mount) mount.innerHTML = `<section class="empty-state container"><p class="eyebrow">Project not found</p><h1>That case study is unavailable.</h1><p>Return to the project collection and select another item.</p><a class="button button-primary" href="index.html#projects">View all projects</a></section>`;
    document.title = 'Project Not Found | Rahmat Maghrobi Alwafi';
    return;
  }

  document.title = `${project.title} | Rahmat Maghrobi Alwafi`;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.setAttribute('content', project.summary);

  const sectionHtml = project.sections.map((section) => `
    <section class="article-section reveal">
      <h2>${escapeHtml(section.title)}</h2>
      <p>${escapeHtml(section.text)}</p>
      ${section.link ? `<a class="card-link" href="${escapeHtml(section.link.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(section.link.label)} <span aria-hidden="true">↗</span></a>` : ''}
    </section>`).join('');

  const galleryHtml = project.images.length ? `
    <section class="article-section reveal">
      <h2>Selected Results</h2>
      <div class="project-gallery">
        ${project.images.map((image) => `<figure class="project-figure"><img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.caption)}" data-enlarge data-caption="${escapeHtml(image.caption)}" loading="lazy"><figcaption>${escapeHtml(image.caption)}</figcaption></figure>`).join('')}
      </div>
    </section>` : '';

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  mount.innerHTML = `
    <section class="project-hero">
      <div class="container">
        <a class="breadcrumb" href="index.html#projects"><span aria-hidden="true">←</span> Back to projects</a>
        <div class="project-hero-grid">
          <div>
            <p class="eyebrow">${escapeHtml(project.status)}</p>
            <h1>${escapeHtml(project.title)}</h1>
            <p class="lead">${escapeHtml(project.summary)}</p>
            <div class="project-meta-grid">
              <div class="project-meta-card"><span class="project-meta-label">Role</span><span class="project-meta-value">${escapeHtml(project.role)}</span></div>
              <div class="project-meta-card"><span class="project-meta-label">Duration</span><span class="project-meta-value">${escapeHtml(project.duration)}</span></div>
              <div class="project-meta-card"><span class="project-meta-label">Focus</span><span class="project-meta-value">${escapeHtml(project.tags[0])}</span></div>
            </div>
          </div>
          <img class="project-cover-large" src="assets/images/covers/${encodeURIComponent(project.slug)}.svg" alt="Project illustration for ${escapeHtml(project.title)}" width="420" height="280">
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container project-content-grid">
        <article class="project-article">${sectionHtml}${galleryHtml}
          <div class="next-project reveal"><a href="project.html?slug=${encodeURIComponent(next.slug)}"><small>Next project</small><strong>${escapeHtml(next.title)} →</strong></a></div>
        </article>
        <aside class="project-sidebar" aria-label="Project information">
          <div class="sidebar-card reveal"><h3>Key Highlights</h3><ul class="highlight-list">${project.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div>
          <div class="sidebar-card reveal"><h3>Technology</h3><ul class="tag-list">${project.tech.map((item) => `<li class="tag">${escapeHtml(item)}</li>`).join('')}</ul></div>
        </aside>
      </div>
    </section>`;

  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: .08 });
  mount.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
})();
