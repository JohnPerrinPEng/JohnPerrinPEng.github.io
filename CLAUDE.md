# JohnPerrinPEng.github.io

Static interactive resume served by GitHub Pages at https://johnperrinpeng.github.io/resume/. The site root has no page on purpose (it returns 404); `.nojekyll` keeps GitHub from rendering README.md there.

- Resume content is in `resume/js/resume-data.js`; rendering and the three topic switches in `resume/js/app.js`; styles in `resume/css/style.css`.
- Bump the `?v=` query on the asset links in `resume/index.html` after changes so browsers pick up new files.
- Preview: `py -m http.server 8000` from the repo root, then open http://localhost:8000/resume/. No build/test.
- Publishing: push to `main`; GitHub Pages rebuilds automatically.
