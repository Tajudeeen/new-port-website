# Tajudeen Isah · Portfolio

[Portfolio](https://deeencode.vercel.app/) · [GitHub](https://github.com/Tajudeeen)

Static HTML, CSS and JavaScript. Run `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000). No build step is required.

## Updating the portfolio

The first three articles in `#projectGrid` are featured. Keep one article per project, use a unique `data-project` and add space-separated filter names in `data-tags`. Search reads the card text and tags. Keep testnets, simulations and spending limits clear in the descriptions. See [asset sources](assets/projects/README.md).

The contact form opens an email draft for the visitor to send. Without JavaScript the full catalog and direct contact links remain available. Font subsets and their licenses are in `assets/fonts`.

## Before publishing

Run `node --check script.js` and `git diff --check`. Test a narrow mobile viewport and desktop, expand the catalog, combine a domain filter with a search, clear an empty result, and verify that an incomplete form focuses the first invalid field. Check the direct email link with scripting disabled.
