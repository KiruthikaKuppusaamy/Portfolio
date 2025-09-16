/* Theme handling */
(function themeSetup() {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const stored = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = stored || (systemPrefersDark ? 'dark' : 'light');
  root.classList.add(initial);
  if (toggle) {
    toggle.setAttribute('aria-pressed', initial === 'dark');
    toggle.addEventListener('click', () => {
      const current = root.classList.contains('dark') ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      root.classList.remove(current);
      root.classList.add(next);
      localStorage.setItem('theme', next);
      toggle.setAttribute('aria-pressed', next === 'dark');
    });
  }
})();

/* Mobile nav */
(function navSetup() {
  const btn = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  if (!btn || !menu) return;
  const close = () => { btn.setAttribute('aria-expanded', 'false'); menu.classList.remove('open'); };
  const open = () => { btn.setAttribute('aria-expanded', 'true'); menu.classList.add('open'); };
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    expanded ? close() : open();
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
})();

/* Projects rendering */
const projects = [
  {
    title: 'Design System Starter',
    description: 'Tokens, components, and theming playground.',
    tags: ['web', 'design'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
    links: { demo: 'https://example.com', code: 'https://github.com' }
  },
  {
    title: 'Performance Analyzer',
    description: 'Lighthouse CI dashboards and PR budgets.',
    tags: ['web'],
    image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1200&auto=format&fit=crop',
    links: { demo: 'https://example.com', code: 'https://github.com' }
  },
  {
    title: 'Creative Codex',
    description: 'Procedural art experiments with canvas.',
    tags: ['other', 'design'],
    image: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop',
    links: { demo: 'https://example.com', code: 'https://github.com' }
  }
];

function renderProjects(filter = 'all') {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const filtered = filter === 'all' ? projects : projects.filter(p => p.tags.includes(filter));
  filtered.forEach(p => {
    const card = document.createElement('article');
    card.className = 'card';
    const media = document.createElement('div');
    media.className = 'card-media';
    media.style.backgroundImage = `url(${p.image})`;
    const body = document.createElement('div');
    body.className = 'card-body';
    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = p.title;
    const meta = document.createElement('div');
    meta.className = 'card-meta';
    meta.textContent = p.description;
    const actions = document.createElement('div');
    actions.className = 'card-actions';
    if (p.links.demo) {
      const a = document.createElement('a'); a.href = p.links.demo; a.target = '_blank'; a.rel = 'noopener'; a.className = 'btn primary'; a.textContent = 'Live Demo'; actions.appendChild(a);
    }
    if (p.links.code) {
      const a = document.createElement('a'); a.href = p.links.code; a.target = '_blank'; a.rel = 'noopener'; a.className = 'btn'; a.textContent = 'Source'; actions.appendChild(a);
    }
    body.appendChild(title); body.appendChild(meta); body.appendChild(actions);
    card.appendChild(media); card.appendChild(body);
    grid.appendChild(card);
  });
}

function setupProjectFilters() {
  const buttons = Array.from(document.querySelectorAll('.filter-btn'));
  buttons.forEach(btn => btn.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    const filter = btn.dataset.filter || 'all';
    renderProjects(filter);
  }));
}

/* Footer year */
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
  renderProjects('all');
  setupProjectFilters();
});


