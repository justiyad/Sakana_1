# Sakana — سكّن

**Your gateway to home · بوابتك إلى المسكن**

A real estate website for finding residential and commercial property for sale or rent. Plain HTML, CSS and JavaScript, with no build step.

## Pages

- `index.html`: home page with search, features, featured and new listings
- `listings.html`: listings with search, filters and sorting
- `about.html`: company, values and team
- `contact.html`: contact details and message form

## Features

- English and Arabic, with a header button that switches the language and flips the layout between LTR and RTL
- Light and dark themes
- Mobile responsive

## Project layout

```
css/styles.css       All styles (theme colours are at the top)
js/data.js           Listings (placeholder data, with Arabic titles/addresses)
js/translations.js   Arabic page text and script-built text in both languages
js/i18n.js           Language switching
js/main.js           Theme, menu, listing cards, search/filter/sort, contact form
img/                 Logos, favicons, hero image (plus the original artwork)
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 5510
```

Then visit http://localhost:5510.

## Notes

- Content is placeholder text and sample listings.
- The contact form doesn't send anything yet. It needs a form service or backend.

## Publish on GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the site on every push to `main`. It copies only the HTML pages and the `css/`, `js/` and `img/` folders.

One-time setup: in the repository, go to **Settings > Pages**, and under **Build and deployment** set **Source** to **GitHub Actions**. The site is then live at https://justiyad.github.io/Sakana_1/.

All links in the site are relative, so the pages work under the `/Sakana_1/` subpath.
