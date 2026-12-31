# SEO deployment and indexing

Deploy the contents of this directory to the public root of `https://quicktijarat.com/`, including `robots.txt` and `sitemap.xml`. The public pages are the homepage, Features and Book a Demo (`youtube-ad.html`). Authenticated application screens on `app.quicktijarat.com` are outside this sitemap.

## Verify production

- `/robots.txt` must return HTTP 200 with plain text and the sitemap URL.
- `/sitemap.xml` must return HTTP 200 with XML and the three public URLs.
- Neither crawl file should redirect to `/` or return homepage HTML. During the November 4, 2026 audit, both redirected to the homepage. Check hosting redirect/fallback rules if this continues after upload; real static files must be served before fallback rules.
- Each sitemap URL must return HTTP 200, allow indexing, and retain its canonical and social metadata in the HTML response.
- Confirm `/images/qt-dashboard.png` is publicly accessible, including to link-preview crawlers.
- Prefer a permanent redirect from HTTP and www variants to the same HTTPS non-www URL while preserving the path and query. The canonical homepage is `/`; `/index.html` may redirect there. Apply these rules in the actual hosting configuration.
- Unknown URLs should return HTTP 404 rather than redirecting to the homepage.

## Google Search Console

1. Open the verified `quicktijarat.com` property, or verify a Domain property through its DNS TXT record if needed.
2. Submit `https://quicktijarat.com/sitemap.xml` in Sitemaps.
3. Inspect `/`, `/features.html` and `/youtube-ad.html`. Run Test Live URL, check indexing eligibility and the selected canonical, then request indexing after deployment.
4. Review Page indexing for excluded pages and inspect the specific reason before making further changes. Use Performance to track page impressions and queries.

These repository changes do not submit anything to Search Console. A sitemap and indexing requests help discovery but do not guarantee indexing, ranking, or a particular date. Google chooses sitelinks automatically; clear titles, headings, and navigation help it understand page relationships.

## Offline POS page

The offline POS has its own site, `https://qtpos.app/`, in the folder `../qtpos`. The server must redirect the old page there, so that the two do not compete in Google: `location = /offline-pos-software.html { return 301 https://qtpos.app/; }`. Keep `downloads/`, because qtpos.app downloads the setup file from here. The notes below are for the old page until it is redirected.

- New app version: replace `downloads/QuickTijarat-POS-Setup.exe` (keep the name) and change `softwareVersion` in the page.
- Demo video: put the YouTube video id in `VIDEO` at the end of the page. The video section is hidden until then.
- Prices are in the table, the first section, the descriptions and the `offers` of the structured data. Search the page for `15,000` and `15000`.

## Slack previews

The homepage and Features now include QuickTijarat descriptions and Open Graph metadata in their initial HTML. Deploy these files before checking previews. Slack may retain an earlier preview; test a newly shared URL after its cache refreshes. Check the live HTML if Themeforest still appears. This work does not post messages to Slack.

## Maintaining public pages

When adding a useful public page, give it a unique title, description, H1 and self-referencing canonical URL; add matching Open Graph metadata, a crawlable link from another page, and its canonical URL to `sitemap.xml`. Avoid adding login-only pages or duplicate URL variants. Add sitemap `lastmod` only when the actual content modification date is known.

References: [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [Google URL inspection](https://support.google.com/webmasters/answer/9012289), [Google sitelinks guidance](https://developers.google.com/search/docs/appearance/sitelinks).
