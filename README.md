# densilraja.github.io

Source of my GitHub Pages site: a single-page portfolio built with React and Vite, showing the
services I offer, selected projects, skills, my working process and a contact section.

<!-- TODO(Densil): this is the older React portfolio; portfolio-website is the newer one. Say here which one is current and link to it, or update this site so both match. -->

## Sections

- **Home:** hero with a short introduction
- **Services:** React development, Spring Boot APIs, full stack development, database
  integration, authentication and deployment
- **Projects:** ScanCrunch (QR-based food ordering), Employee Management System and
  Attendance Management System
- **Skills:** frontend, backend and other tools
- **Process:** how I work on a project
- **Contact:** call to action and footer
- Responsive navigation with a mobile menu

## Tech stack

| Part | Technology |
| --- | --- |
| UI | React 19 (function components and hooks) |
| Build | Vite 8 |
| Styling | Plain CSS (`App.css`, `index.css`) |
| Linting | ESLint 10 with React Hooks rules |
| Deploy | `gh-pages` package to GitHub Pages |

## Run locally

Requirements: Node.js 20 or later.

```bash
git clone https://github.com/densilraja/densilraja.github.io.git
cd densilraja.github.io
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run deploy` | Build, then publish `dist/` with `gh-pages` |

## Project structure

```
src/
├── App.jsx      # all sections; projects, services and skills are arrays at the top
├── App.css      # section styles
├── index.css    # global styles
└── main.jsx     # React entry point
public/          # favicon and icons
```

To change the content, edit the `projects`, `services` and `skills` arrays at the top of
`src/App.jsx`.

## Known gaps

- Project cards point to images under `public/projects/`, which are not in the repository yet,
  so the images don't show.
- Project links go to the GitHub profile rather than to each project's repository.
