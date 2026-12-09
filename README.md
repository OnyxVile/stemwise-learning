# STEM Study Bench

Interactive study website from the proposal PDF: grade/book/chapter selector, labeled plant-cell diagram, searchable periodic table, 2D vector visualizer (magnitude, direction, A+B, dot product) and flashcards with known / needs-review tracking.

React 18 + Vite 5. All content is local data in `src/data.js`. **No API keys, no database, no paid services, no environment variables.** The site collects no personal data. (Supabase, from the proposal's "later" list, has a free tier and would be the first thing to add for accounts.)

## Run locally
```
npm install
npm test        # vector maths tests
npm run dev     # http://localhost:5173
npm run build   # outputs dist/
```
Requires Node 18+.

## Deploy on Vercel (primary)
1. Create a GitHub repo and push this folder (`git init && git add . && git commit -m "init" && git branch -M main && git remote add origin <url> && git push -u origin main`).
2. vercel.com → Sign up with GitHub → **Add New → Project** → import the repo.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output directory `dist`. Click **Deploy**.
4. Every push to `main` redeploys automatically. The free Hobby plan is for non-commercial use, which fits a school project.

## Netlify
1. app.netlify.com → **Add new site → Import an existing project** → pick the repo.
2. Build command `npm run build`, publish directory `dist` → **Deploy**.
(Or drag the `dist/` folder onto app.netlify.com/drop after `npm run build`.)

## GitHub Pages
1. Repo → **Settings → Pages → Source: GitHub Actions**.
2. Add `.github/workflows/pages.yml`:
```yaml
name: Pages
on: { push: { branches: [main] } }
permissions: { contents: read, pages: write, id-token: write }
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: { name: github-pages, url: "${{ steps.d.outputs.page_url }}" }
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm install && npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
      - id: d
        uses: actions/deploy-pages@v4
```
`base: './'` in `vite.config.js` already makes asset paths work under `/repo-name/`.

## Adding content
- Flashcards / chapters: edit `books` in `src/data.js`.
- Elements: all 118 live in `src/elements.js`; check any value against your textbook.
- Write original explanations; don't paste copyrighted textbook text.

## Quality and security notes
- CI (`.github/workflows/ci.yml`) runs tests and the build on every push.
- Accessibility: keyboard-operable diagram parts, labeled inputs, visible focus, 44px targets, dark mode, reduced-motion respected.
- SEO: title and meta description in `index.html`. Add a `public/favicon.svg` if you like.
- Have a teacher check all science content before sharing the link, and report real pilot results (5–10 testers) as the proposal says.
