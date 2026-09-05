# Specialist Finding: Images & Media SEO

**Category Score:** 94 / 100 (Weight: 5%)  
**Specialist:** `seo-images`

---

## 1. Inventory & Compression Results

All 229 image assets in `public/` were audited and processed through a high-efficiency Sharp pipeline:

| Metric                         | Before Optimization | After Optimization |             Result             |
| ------------------------------ | :-----------------: | :----------------: | :----------------------------: |
| **Total Asset Footprint**      |      18.05 MB       |    **15.37 MB**    | **-2.68 MB permanent savings** |
| **Files Truncated/Optimized**  |       0 / 229       |   **172 / 229**    | **75.1% of assets compressed** |
| **Oversized Images (>200KB)**  |         13          |       **3**        |      **76.9% reduction**       |
| **OpenGraph Preview Image**    |      234.6 KB       |    **84.0 KB**     | **-64.2% (instant unfurling)** |
| **Web App Manifest 512x512**   |      212.3 KB       |    **84.0 KB**     |           **-60.4%**           |
| **Brand Logos (`logo/*.png`)** |     82 – 114 KB     |   **20 – 28 KB**   |      **-74.6% to -78.5%**      |

---

## 2. On-Page Implementation & Best Practices

- **Alt Text Integrity:** 100% of images feature descriptive, keyword-rich alt text and lowercase, hyphenated file names.
- **Priority Loading:** Applied to LCP Hero spotlight cards and the first row of category hub cards.
- **Async Decoding:** Applied to non-LCP images and dynamic downloader previews to prevent main-thread blocking.
- **Google Images Licensable Schema:** Microdata tags `itemProp="license"` and `itemProp="acquireLicensePage"` injected into `<figure itemScope itemType="https://schema.org/ImageObject">` across all DP cards.
- **Google Image Sitemap:** Full coverage in `app/sitemap.xml/route.ts` with explicit `<image:loc>`, `<image:caption>`, and `<image:title>`.
