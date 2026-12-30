# Om Jamale Resume Website

A fast, mobile-friendly static resume site for Om Jamale.
URL `https://om-jamale.github.io/resume/`.

## Local preview

From the project directory, run:
URL :
```sh
python -m http.server 8000
```

Open `http://localhost:80`.

## Content

Editable site text is stored in `content.js`. The page structure and behavior are in `index.html`, `app.js`, and `styles.css`.

## Deployment

The repository includes a GitHub Actions workflow for GitHub Pages:

1. Push the `main` branch to GitHub.
2. In repository Settings → Pages, set Source to **GitHub Actions**.
3. Pushes to `main` deploy automatically.

The deployed site is published through GitHub Pages. No environment variables or secrets are required.
