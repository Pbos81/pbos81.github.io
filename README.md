# Philmont Bostic — personal website

A static portfolio hosted on GitHub Pages. The homepage, academic and ministry pages, CV, and contact page are at the repository root. The shared design is in `site.css`; small interactive enhancements are in `site.js`.

## Adding content
- Video sermons and messages: add a YouTube embed card to `videos.html`. Feature up to three recordings on `sermons.html`. Keep an external watch link and use the actual recording title where known.
- Sermons: create a new HTML page under `sermons/`, using an existing page as a template. Update its page title, published date, recording, and navigation to related sermons. Add a corresponding `archive-card` in the correct year group on `sermons.html` (with `data-year` and `data-title`). Add a year group and filter option if needed.
- Writing: create a new HTML page under `writing/` from a reflection or poem template, and add a card under Reflections or Poetry in `writing.html`.
- Keep filenames brief, lowercase, and hyphen-separated. All pages should link to the shared CSS, JS, and navigation. Store only publicly appropriate content in this repository.
- The Contact page uses Formspree. Do not place personal email addresses in the site's source.

## Migration status
The full existing writing archive is copied as published. One source post, Preaching Without Hope, ends in the middle of a sentence and needs the author's missing conclusion. The audio sermon archive contains 46 individual audio pages whose recordings refer directly to original Squarespace-hosted media. The video collection contains 19 unique YouTube embeds from the original Video page, including the video that already had its own sermon page. Twelve older videos had no published title in the original embedded markup, so they are grouped under More video recordings. One empty original video placeholder was omitted. These Squarespace recordings must be migrated or backed up before canceling that service. The older faith testimony material still links to Squarespace.

The current noindex setting remains in place pending final launch approval.
