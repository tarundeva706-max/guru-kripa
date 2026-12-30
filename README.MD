# Guru Kripa

Static multilingual storefront website for **Guru Kripa** mustard oil products, with English (`/en/`) and Hindi (`/hi/`) landing pages, a shared product catalog, and search-engine verification/SEO files.

## Project Structure

```text
guru-kripa/
├── en/
│   └── index.html                   # English storefront view
├── hi/
│   └── index.html                   # Hindi storefront view
├── images/
│   ├── original-photos/
│   │   ├── mustard-oil-1l.webp
│   │   ├── mustard-oil-500ml.webp
│   │   └── mustard-oil.webp
│   ├── logo.webp                    # Brand logo
│   ├── loose-mustard-oil.webp
│   ├── mustard-oil-5l.webp
│   └── mustard-oil-15l.webp
├── _headers.txt                     # HTTP caching / security headers (host-dependent)
├── BingSiteAuth.xml                 # Bing Webmaster verification file
├── google8cfcb33b1793080a.html      # Google Search Console verification file
├── index.html                       # Root entry / language redirect or landing page
├── products.js                      # Product catalog definitions
├── robots.txt                       # Crawler directives
├── script.js                        # Client-side UI and catalog behavior
├── sitemap.xml                      # XML sitemap for indexed routes
└── style.css                        # Shared stylesheet
```

## Key Components

- **Localization (`index.html`, `en/index.html`, `hi/index.html`)**: Root entry plus localized English and Hindi entry points. Keep `<link rel="canonical">` and `hreflang` tags aligned across all three files.
- **Catalog & Interactivity (`products.js`, `script.js`, `style.css`)**: Product SKUs (`500ml`, `1L`, `5L`, `15L`, and loose oil) are defined in `products.js` and rendered/managed via `script.js` and `style.css`.
- **Media Assets (`images/`)**: WebP product photos and brand logo. Keep `images/original-photos/` as source masters if your build/upload pipeline only serves top-level `images/*.webp` assets.
- **SEO & Hosting Metadata**: `robots.txt`, `sitemap.xml`, `BingSiteAuth.xml`, the Google verification file, and `_headers.txt`.

## Local Preview

Because this is a static site, serve it over HTTP rather than `file://` so relative paths and scripts behave consistently:

```bash
# Python
python -m http.server 8000

# Node (if installed)
npx serve .
```

Then open `http://localhost:8000/` (and check `/en/` and `/hi/`).

## Deployment Notes

- Upload the contents of `guru-kripa/` to your static host's web root.
- Verify whether your host reads `_headers.txt` as-is (for example, Cloudflare Pages uses `_headers` without the `.txt` extension).
- Confirm `sitemap.xml` and `robots.txt` reference the production domain and that verification files remain publicly reachable.
- Update `products.js` and `images/` together when adding pack sizes or replacing photos.