# Om Jamale Resume Website

A fast, mobile-friendly static resume website for Om Jamale.

**[View the live website](https://om-jamale.github.io/resume/)**

## Instructions

### For visitors

Open the live website above to view the resume. The site is responsive and works on desktop and mobile devices.

### For me

#### Edit the resume

Update the resume content in `content.js`. The page structure is in `index.html`, behavior is in `app.js`, and styling is in `styles.css`.

#### Preview locally

From the project directory, start a local server:

```sh
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

#### Deploy

The repository includes a GitHub Actions workflow for GitHub Pages:

1. In the repository settings, open **Pages** and set **Source** to **GitHub Actions**.
2. Push changes to the `main` branch:

```sh
git add .
git commit -m "Update resume"
git push origin main
```

The website will deploy automatically. No environment variables or secrets are required.
