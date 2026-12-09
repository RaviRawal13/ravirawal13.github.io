# Ravi Rawal — Principal Engineer

I am a Principal Engineer specializing in Platform Engineering, Architecture Strategy, AI-assisted Software Delivery, and Engineering Transformation. Over the past 11+ years, I have built scalable engineering platforms, modernized ecosystems, and enabled engineering organizations to deliver software faster, more reliably, and at scale.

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
