# Jimmy Pan — Engineering Portfolio

This repository contains [Jimmy Pan's personal engineering portfolio](https://j1m1-p.github.io/). It highlights projects, technical experience, and interests across firmware, embedded systems, robotics, and software development.

## Website overview

The site provides a concise introduction to Jimmy's background, expandable project case studies, an experience timeline, testimonials, a downloadable resume, and contact links. It also includes a small interactive terminal and a few intentionally playful details.

## Tech stack

- React 19 and React Router 7
- Vite 7
- Tailwind CSS 4 plus project-specific CSS
- ESLint 9
- GitHub Actions and GitHub Pages

## Local development

Use Node.js 20.19 or newer (Node.js 22.12+ or 24 is also supported). Install the locked dependencies and start the Vite development server:

```bash
npm ci
npm run dev
```

Create and inspect a production build with:

```bash
npm run build
npm run preview
```

Run the repository's static checks with:

```bash
npm run lint
```

Run the terminal command, path, and autocomplete tests with `npm test`.

In the interactive terminal, press Tab to complete command names or paths for
`ls`, `cat`, `cd`, and `open`. A unique match completes the name; multiple matches
extend the shared prefix and display matching names below the input. Directories
end in `/` so you can continue completing nested paths. Relative paths, `/`, and
`~/` are supported. Use Shift+Tab to move keyboard focus out of the input.

Use `ls -l` for aligned type, size, and name columns, `ls -lh` for readable sizes,
`ls -a` to include hidden names, or `ls -1` for one name per line. Flags can be
combined, for example `ls -lah projects/`, and Tab completes flags and paths.
Sizes describe the virtual files' text content, including files with external
download links. Run `ls --help` for all listing options.

## Project structure and maintenance

```text
.github/workflows/deploy.yml    GitHub Pages build and deployment
public/images/                  Static images, icons, and resume PDF
src/components/                 Shared layout and interface components
src/content/                    Portfolio content and terminal data
src/features/                   Components grouped by site feature
src/pages/                      Route-level page components
src/utils/                      Shared browser utilities
src/App.jsx                     Application routes and global interactions
src/index.css                   Global, responsive, and animation styles
```

Most routine content updates are intentionally data-driven:

- Add or edit projects in `src/content/projects.js`. The file includes a commented entry template for featured and secondary projects.
- Add or edit timeline entries in `src/content/experiences.js`. A commented entry template documents every supported field.
- Update personal copy, navigation, contact links, testimonials, technology logos, and the resume path in `src/content/site.js`.
- Store project media under `public/images/projects/<project-name>/` and experience media under `public/images/experience/`. Paths referenced from content files begin with `/images/` and are case-sensitive on GitHub Pages.
- Replace `public/images/resume/Resume_JimmyPan.pdf` to update the downloadable resume without changing its existing links. If the filename changes, update the single `resume.url` value in `src/content/site.js`.

Images used across the site start preloading during the initial loading screen,
including images inside expandable project details. The current page receives
priority, and completed image requests are reused during navigation. The loader
waits up to 2.8 seconds for page, font, and image readiness before finishing its
animation; remaining downloads continue in the background. Content images are
collected automatically from the project, experience, and technology lists;
register new fixed image paths in `src/utils/siteImagePreloader.js`.

The files under `public/images/cats/protected/` are retained source references for the site's cat interactions and should not be modified as part of general asset cleanup.

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`. The workflow installs dependencies with `npm ci`, builds the site, uploads `dist/`, and deploys it through GitHub Pages.

The application uses browser-side routing and is hosted at the user-site root (`/`). Keep static asset paths rooted at `/images/` and preserve filename capitalization so they resolve correctly in the Linux-based build and on GitHub Pages.
