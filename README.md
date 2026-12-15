# Philmont Bostic — personal website

A static portfolio hosted on GitHub Pages. The homepage, academic and ministry pages, CV, and contact page are at the repository root. The shared design is in `site.css`; small interactive enhancements are in `site.js`.

## Adding content
- Sermons: create a new HTML page under `sermons/`, using an existing page as a template. Update its page title, published date, recording, and navigation to related sermons. Add a corresponding `archive-card` in the correct year group on `sermons.html` (with `data-year` and `data-title`). Add a year group and filter option if needed.
- Writing: create a new HTML page under `writing/` from a reflection or poem template, and add a card under Reflections or Poetry in `writing.html`.
- Keep filenames brief, lowercase, and hyphen-separated. All pages should link to the shared CSS, JS, and navigation. Store only publicly appropriate content in this repository.
- The Contact page uses Formspree. Do not place personal email addresses in the site's source.

## Migration status
The full existing writing archive is copied as published. One source post, Preaching Without Hope, ends in the middle of a sentence and needs the author's missing conclusion. The sermon archive contains 47 individual pages; 46 recordings refer directly to original Squarespace-hosted media and one uses the original YouTube embed. These Squarespace recordings must be migrated or backed up before canceling that service. The older faith testimony material still links to Squarespace.

The current noindex setting remains in place pending final launch approval.
