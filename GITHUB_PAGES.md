# GitHub Pages deployment

This project is a static Jet Booking landing page.

## Recommended GitHub Pages settings

The repository includes a GitHub Actions workflow:

`.github/workflows/deploy-pages.yml`

Recommended settings after pushing:

1. Open the repository on GitHub.
2. Go to `Settings`.
3. Go to `Pages`.
4. Under `Build and deployment`, choose:
   - Source: `GitHub Actions`

The workflow publishes the static site from the repository root.

## Alternative branch deployment

After pushing the repository to GitHub:

1. Open the repository on GitHub.
2. Go to `Settings`.
3. Go to `Pages`.
4. Under `Build and deployment`, choose:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Save.

The site will publish at:

`https://USERNAME.github.io/REPOSITORY/`

## Current static files

- `index.html`
- `styles.css`
- `script.js`
- `public/images/private-jet-hero.svg`
