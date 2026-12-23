# Christian Riccio — personal portfolio

Static portfolio for [Christian Riccio, PhD](https://christianriccio.github.io), built with Vite and deployed from this repository to GitHub Pages.

Live site: [https://christianriccio.github.io](https://christianriccio.github.io)

## Local development

```bash
npm install
npm run dev
```

The development server prints a local URL (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

`npm run build` writes the static site to `dist/`.

## GitHub Pages deployment

Pushes to `main` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Check out the repository
2. Install dependencies with `npm ci`
3. Build with `npm run build`
4. Upload `./dist` as the Pages artifact
5. Deploy with the official GitHub Pages Actions

You can also start the same workflow manually from the Actions tab (`workflow_dispatch`).

In the repository settings, GitHub Pages should use **GitHub Actions** as the source.

## Privacy

The public site and downloadable CV omit phone number, date of birth, and street address. Location is listed as Italy.
