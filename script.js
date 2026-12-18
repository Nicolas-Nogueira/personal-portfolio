// Renders Experience, Projects, Coursework and Skills from the files in data/.
// Loaded as a module from index.html, so the page needs a web server (not file://).

import { projects }   from './data/projects.js';
import { experience } from './data/experience.js';
import { coursework } from './data/coursework.js';
import { skills }     from './data/skills.js';

function render(id, items, toHtml) {
  document.getElementById(id).innerHTML = items.map(toHtml).join('');
}

render('projects-list', projects, p => `
  <article class="project">
    ${p.image ? `<img src="${p.image}" alt="${p.alt}" width="640" height="400" loading="lazy">` : ''}
    <div class="project-text">
      <h3>${p.title}</h3>
      <p class="meta">${[p.year, p.note].filter(Boolean).join(', ')}</p>
      <p>${p.description}</p>
      <p class="meta">Built with ${p.tags.join(', ')}</p>
      <p class="links">
        ${p.links.repo ? `<a href="${p.links.repo}">Code on GitHub</a>` : ''}
        ${p.links.live ? `<a href="${p.links.live}">See it live</a>` : ''}
      </p>
    </div>
  </article>`);

render('experience-list', experience, e => `
  <article class="job">
    <h3>${e.role}, <span>${e.company}</span></h3>
    <p class="meta">${e.dates}</p>
    <p>${e.summary}</p>
  </article>`);

render('coursework-grid', coursework, g => `
  <div>
    <h3>${g.category}</h3>
    <ul>${g.courses.map(c => `<li>${c}</li>`).join('')}</ul>
  </div>`);

render('skills-groups', skills, g => `<div><dt>${g.category}</dt><dd>${g.items.join(', ')}</dd></div>`);

document.getElementById('footer-year').textContent = new Date().getFullYear();

// Scroll reveal. Sections are only hidden once this runs, so the page still shows if the script fails.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting));
  }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
  document.querySelectorAll('.intro, .block').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}
