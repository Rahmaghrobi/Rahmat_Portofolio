(() => {
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const project = projects.find((item) => item.slug === slug);
  const mount = document.querySelector('[data-project-page]');

  const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[char]));

  const revealItems = (items) => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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

  if (!mount || !project) {
    if (mount) {
      mount.innerHTML = `
        <section class="empty-state container">
          <p class="eyebrow">Project not found</p>
          <h1>That case study is unavailable.</h1>
          <p>Return to the project collection and select another item.</p>
          <a class="button button-primary" href="index.html#projects">View all projects</a>
        </section>`;
    }
    document.title = 'Project Not Found | Rahmat Maghrobi Alwafi';
    return;
  }

  document.title = `${project.title} | Rahmat Maghrobi Alwafi`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', project.summary);

  let figureCounter = 0;
  const renderFigure = (image) => {
    figureCounter += 1;
    const allowedVariants = ['diagram', 'portrait', 'photo', 'dashboard', 'square', 'comparison', 'panorama', 'landscape', 'poster'];
    const variant = allowedVariants.includes(image.variant) ? image.variant : 'landscape';
    const caption = image.caption || `Project figure ${figureCounter}`;
    const alt = image.alt || caption;
    const label = image.label || `Figure ${String(figureCounter).padStart(2, '0')}`;

    return `
      <figure class="project-figure project-figure-${variant}">
        <button class="project-image-button" type="button" aria-label="Open figure ${figureCounter}: ${escapeHtml(caption)}" data-enlarge data-caption="${escapeHtml(caption)}">
          <span class="project-image-stage project-image-stage-${variant}">
            <img src="${escapeHtml(image.src)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">
          </span>
        </button>
        <figcaption>
          <span>${escapeHtml(label)}</span>
          <span>${escapeHtml(caption)}</span>
        </figcaption>
      </figure>`;
  };

  const groups = Array.isArray(project.visualGroups) ? project.visualGroups : [];
  const fallbackSections = Array.isArray(project.sections) ? project.sections : [];
  const brief = project.brief && typeof project.brief === 'object' ? project.brief : {};
  const briefEntries = [
    ['Objective / problem', brief.objective],
    ['System or acquisition design', brief.system],
    ['Method or model', brief.method],
    ['Result or intended output', brief.output]
  ].filter(([, value]) => value);
  const briefHtml = briefEntries.length
    ? `<section class="project-brief reveal" aria-label="Project brief">
        <dl class="project-brief-grid">
          ${briefEntries.map(([label, value], index) => `
            <div class="project-brief-item">
              <dt><span>${String(index + 1).padStart(2, '0')}</span>${escapeHtml(label)}</dt>
              <dd>${escapeHtml(value)}</dd>
            </div>`).join('')}
        </dl>
      </section>`
    : '';

  const storyHtml = groups.length
    ? groups.map((group, groupIndex) => {
        const allowedLayouts = ['feature', 'single', 'pair', 'stack', 'split', 'hardware', 'compare', 'text'];
        const layout = allowedLayouts.includes(group.layout) ? group.layout : 'single';
        const images = Array.isArray(group.images) ? group.images : [];
        const points = Array.isArray(group.points) ? group.points : [];
        const pointsHtml = points.length
          ? `<ul class="chapter-points">${points.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}</ul>`
          : '';
        const copy = `
          <header class="visual-chapter-header">
            <span class="visual-chapter-number">${String(groupIndex + 1).padStart(2, '0')}</span>
            <div>
              <p>${escapeHtml(group.kicker || 'Project stage')}</p>
              <h3>${escapeHtml(group.title || 'Project chapter')}</h3>
              ${group.description ? `<p class="visual-chapter-description">${escapeHtml(group.description)}</p>` : ''}
              ${pointsHtml}
            </div>
          </header>`;
        const gallery = images.length
          ? `<div class="project-gallery project-gallery-${layout === 'feature' ? 'single' : layout}">${images.map(renderFigure).join('')}</div>`
          : '';

        return layout === 'feature'
          ? `<section class="visual-chapter visual-chapter-feature reveal"><div class="visual-chapter-feature-grid">${copy}${gallery}</div></section>`
          : `<section class="visual-chapter visual-chapter-${layout} reveal">${copy}${gallery}</section>`;
      }).join('')
    : fallbackSections.map((section, index) => `
        <section class="visual-chapter visual-chapter-text reveal">
          <header class="visual-chapter-header">
            <span class="visual-chapter-number">${String(index + 1).padStart(2, '0')}</span>
            <div><p>Project stage</p><h3>${escapeHtml(section.title)}</h3><p class="visual-chapter-description">${escapeHtml(section.text)}</p></div>
          </header>
        </section>`).join('');

  const documentHtml = project.documents?.length ? `
    <div class="sidebar-card reveal">
      <h3>Project resources</h3>
      <ul class="source-list">
        ${project.documents.map((source) => {
          const attributes = source.download
            ? ' download'
            : ' target="_blank" rel="noopener noreferrer"';
          return `<li><a href="${escapeHtml(source.href)}"${attributes}><span>${escapeHtml(source.label)}</span><span class="source-type">${escapeHtml(source.type)}</span></a></li>`;
        }).join('')}
      </ul>
    </div>` : '';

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
          ${window.PortfolioUI.projectMark(project, true)}
        </div>
      </div>
    </section>
    <section class="section project-case-study">
      <div class="container project-content-grid">
        <article class="project-article">
          <header class="project-story-heading reveal">
            <p class="eyebrow">Project overview</p>
            <h2>${escapeHtml(project.storyTitle || 'Project walkthrough')}</h2>
            ${project.storyIntro ? `<p>${escapeHtml(project.storyIntro)}</p>` : ''}
          </header>
          ${briefHtml}
          <div class="project-evidence-heading reveal">
            <p class="eyebrow">Evidence and implementation</p>
            <h2>How the project was built and evaluated</h2>
          </div>
          <div class="visual-chapter-list">${storyHtml}</div>
          <div class="next-project reveal">
            <a href="project.html?slug=${encodeURIComponent(next.slug)}"><small>Next project</small><strong>${escapeHtml(next.title)} →</strong></a>
          </div>
        </article>
        <aside class="project-sidebar" aria-label="Project information">
          <div class="sidebar-card reveal"><h3>Key evidence</h3><ul class="highlight-list">${project.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div>
          <div class="sidebar-card reveal"><h3>Technology</h3><ul class="tag-list">${project.tech.map((item) => `<li class="tag">${escapeHtml(item)}</li>`).join('')}</ul></div>
          ${documentHtml}
        </aside>
      </div>
    </section>`;

  revealItems([...mount.querySelectorAll('.reveal')]);
})();
