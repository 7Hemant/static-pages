# Birthday & New Year

A romantic two-page Next.js site with an interactive Three.js heart, a birthday
note, and a New Year countdown.

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The New Year page is at
`/new-year`.

## Deploy to GitHub Pages

The workflow in `.github/workflows/static.yml` builds a static export and
deploys it whenever changes are pushed to `main`. In the repository settings,
set **Pages → Build and deployment → Source** to **GitHub Actions**.

The workflow applies the repository name as the Pages base path, so the site is
served at `https://<owner>.github.io/<repository>/`.
