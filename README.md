# personal-portfolio

My personal website: https://nicolas-nogueira.github.io/personal-portfolio/

It's a plain HTML, CSS and JavaScript site with no build step. GitHub Actions publishes it to GitHub Pages on every push to `main` (see `.github/workflows/static.yml`).

## Files

| Path | What it holds |
|---|---|
| `index.html` | The page: intro, section headings, contact details, resume link |
| `style.css` | All styles. Colors, font and spacing are variables at the top in `:root` |
| `script.js` | Fills in projects, work, skills and courses from `data/`, and runs the scroll fade-in |
| `data/experience.js` | Jobs, newest first, one sentence each |
| `data/projects.js` | Projects, newest first. Each entry should match its GitHub repo |
| `data/coursework.js` | Courses grouped by area |
| `data/skills.js` | Skills grouped by area |
| `images/` | Headshot and resume PDF |
| `images/charts/` | Charts copied from the project repos for the project cards (the other two cards use charts already in `images/`) |

## Editing content

Most updates only touch a file in `data/`. A project's `image` field points at a chart from that project's repo; leave it out and the card shows text only. Copy an existing entry, change the text, and push. The comment at the top of each file lists its fields.

To swap the resume, put the new PDF in `images/` and update the two links to it in `index.html` (the Resume link in the header and the Resume (PDF) button).

## Running it locally

`script.js` is an ES module, and browsers block modules on `file://` pages, so opening `index.html` directly shows empty sections. Serve the folder instead:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

The page loads its font (Bricolage Grotesque) from Google Fonts. Without a connection it falls back to the system sans-serif.
