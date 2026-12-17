# KNOW ME 2.0 · Arsene Kahunga

A visual portfolio for Arsene Kahunga, built as a static website with the supplied KNOW ME logo and all 135 photos from the provided image folder.

## Run locally

From this folder, start a small local web server:

```powershell
py -m http.server 4173
```

Open [http://localhost:4173](http://localhost:4173). ES modules work over a local web server; opening `index.html` directly with `file://` is not supported.

## Project map

- `index.html` — page shell, metadata and structured profile data for search and sharing.
- `src/portfolio.js` — image-led page rendering, image carousel, 135-photo gallery, transitions, contact dock and photo lightbox.
- `src/gallery.js` — archive photo data and original filenames.
- `src/profile.js` — identity and contact details.
- `src/portfolio.css` — responsive layout, image mosaic, type and motion.
- `assets/archive/` — 135 optimized photographs for the gallery.
- `assets/` — supplied KNOW ME logo and downloadable vCard.
- `image-manifest.json` — maps all gallery photos to the original filenames.

## Profile configuration

The content is separated from the presentation in `src/profile.js`. To add a profile, duplicate that data object, supply the same content groups, add its images and contact card, and point the page shell at the new profile. The rendering helpers in `src/main.js` use the chapter data and content arrays rather than storing Arsene’s details inside reusable layout logic.

Contact and social links are editable fields in `profile.person.contact`. Update the permanent profile URL before publishing to a new domain so the share and copy actions continue to point to the canonical profile.

## Image curation

All 135 original files remain untouched. Gallery copies are resized to a maximum 1,100 px edge and saved as optimized JPEGs. The mosaic lazy-loads images; the hero carousel uses five of the same archive photos. The lightbox lets visitors move through the full collection.

## Production

The site has no build step. Programming-language and framework marks load as SVGs from the pinned Simple Icons 16.41.0 CDN; labels remain visible if the marks cannot load. Deploy the folder to any static web host with HTTPS. Update the canonical profile URL in `src/profile.js`, `index.html` structured metadata and the downloadable vCard if the deployment URL changes.
