# Elena Chen — Principal Distributed Systems Engineer

Personal website, systems architecture case studies, career timeline, and engineering blog built with [Docusaurus](https://docusaurus.io/) and Tailwind CSS.

## Local Development

```bash
npm install
npm run start
```

Typecheck and create a production build:

```bash
npm run lint
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Publishing to GitHub & GitHub Pages

1. Push this repository to GitHub on the `main` (or `master`) branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.

The included `.github/workflows/deploy.yml` workflow automatically detects your GitHub Pages URL and repository subpath (`SITE_URL` and `BASE_URL`), runs TypeScript checks, builds the static Docusaurus output into `build/`, and deploys it to GitHub Pages on every push.
