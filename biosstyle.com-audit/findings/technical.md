# Technical SEO Specialist Finding: BiosStyle.com

## 1. Indexation & Crawl Budget

- **XML Sitemap:** Dynamic route at `/sitemap.xml` properly renders valid XML with 51 URLs and 351 images. Last Google Search Console crawl: 2026-09-30 (0 errors, 0 warnings).
- **Search Page Indexing Leak:**
  - Route: `/search`
  - Status: Included in `sitemap.xml` with priority 0.8; `metadata.robots` has `index: true, follow: true`.
  - Risk: Internal search queries (`/search?q=...`) can spawn unbounded duplicate URLs.
  - Fix: Set `index: false, follow: true` on `/search`, remove from sitemap, and add `Disallow: /search` to `robots.txt`.

## 2. Status Codes & Error Handling

- **Custom 404 Route (`app/not-found.tsx`):**
  - Current: Displays a "Coming Soon" splash page with a 14-day countdown and heavy animated canvas.
  - Issue: High cognitive friction for visitors landing on broken links; potential soft-404 risk.
  - Fix: Simplify to standard 404 with search input and category navigation.

## 3. Canonical Architecture

- **Implementation:** `metadataBase: new URL("https://www.biosstyle.com")` in `app/layout.tsx`.
- Individual subpages declare clean self-referencing canonicals using relative or full URLs.
- No canonical mismatch detected.

## 4. Crawlers & AI Readiness

- **`robots.txt`:** Fully compliant. OpenAI, Claude, Perplexity, and Google-Extended crawlers explicitly whitelisted.
- **`llms.txt`:** Formatted correctly with canonical paths, licenses, and markdown anchor links.
