# RnPsoft Website

## Build

Run `npm run build` to generate the static site in `dist/`. The build uses
Node.js and does not require the Express server.

## Deploy to GitHub Pages

The workflow in `.github/workflows/pages.yml` builds and deploys the site when
changes are pushed to `main`. In the repository settings, open **Pages** and set
the build and deployment source to **GitHub Actions**. The first deployment
will then publish the generated site at the repository's GitHub Pages URL.
