# SEO Implementation Action Plan: BiosStyle.com

**Execution Priority:** Falsifiable, high-impact tasks ordered by ROI.

---

## Phase 1: Immediate CTR & Quick-Win Fixes (Days 1–3)

### Task 1.1: Fix Intent Mismatch & Rewrite Metadata on Aesthetic DP

- **File:** [`d:\biosstyle\insta-site\app\dp\aesthetic-dp-for-instagram\data.ts`](file:///d:/biosstyle/insta-site/app/dp/aesthetic-dp-for-instagram/data.ts)
- **Problem:** 23,101 impressions, 0.19% CTR. Meta description and keywords stuffed with off-topic fashion terms ("winter outfits, jeans").
- **Target Changes:**
  - **New Title:** `Aesthetic DP for Instagram – 100+ HD Profile Pictures (2026)`
  - **New Description:** `Download 100+ aesthetic DPs for Instagram in 1080p Full HD. Dark moody shadows, minimal pastel, vintage vibes & golden hour avatars. Free 1-tap download, no watermark!`
  - **Clean Keywords:** Remove fashion terms; focus strictly on `aesthetic dp for instagram, aesthetic dp, instagram aesthetic dp, dark aesthetic dp, minimal dp instagram, cute aesthetic dp, aesthetic avatar`.
- **Falsification Metric:** 14-day post-deploy GSC report shows CTR for query `aesthetic dp for instagram` rising from 0.12% to >1.5%.

### Task 1.2: Plug Internal Search Crawl Budget Leak

- **Files:**
  - [`d:\biosstyle\insta-site\app\search\page.tsx`](file:///d:/biosstyle/insta-site/app/search/page.tsx)
  - [`d:\biosstyle\insta-site\app\sitemap.xml\route.ts`](file:///d:/biosstyle/insta-site/app/sitemap.xml/route.ts)
  - [`d:\biosstyle\insta-site\public\robots.txt`](file:///d:/biosstyle/insta-site/public/robots.txt)
- **Changes:**
  - Change `metadata.robots` in `app/search/page.tsx` to `{ index: false, follow: true }`.
  - Remove `{ path: "/search", changefreq: "daily", priority: 0.8 }` from `app/sitemap.xml/route.ts`.
  - Add `Disallow: /search` to `public/robots.txt`.

### Task 1.3: Resolve Girls DP Keyword Cannibalization

- **Files:**
  - [`d:\biosstyle\insta-site\app\dp\best-dp-for-instagram-for-girls\data.ts`](file:///d:/biosstyle/insta-site/app/dp/best-dp-for-instagram-for-girls/data.ts)
  - [`d:\biosstyle\insta-site\app\dp\instagram-dp-for-girls\data.ts`](file:///d:/biosstyle/insta-site/app/dp/instagram-dp-for-girls/data.ts)
- **Solution:**
  - Option A (Recommended): 301 redirect `/dp/instagram-dp-for-girls` to `/dp/best-dp-for-instagram-for-girls` and consolidate link equity.
  - Option B: Differentiate content completely — rename `/dp/instagram-dp-for-girls` to "Cute Girls DP" and `/dp/best-dp-for-instagram-for-girls` to "Attitude Girls DP" with mutually exclusive image sets and keywords. Clean out "hoco hairstyles" keyword stuffing.

---

## Phase 2: Mobile Core Web Vitals Optimization (Days 4–7)

### Task 2.1: Defer Third-Party Ad & Analytics Scripts

- **File:** [`d:\biosstyle\insta-site\app\layout.tsx`](file:///d:/biosstyle/insta-site/app/layout.tsx)
- **Changes:**
  - Replace synchronous `<script>` tag for Google AdSense with `next/script` using `strategy="lazyOnload"`.
  - Set Microsoft Clarity and OneSignal initialization to `strategy="lazyOnload"`.
- **Falsification Metric:** Mobile PageSpeed score increases from 66 to >80; Mobile TBT drops below 200ms.

### Task 2.2: Preload Above-the-Fold Images

- **Files:** [`d:\biosstyle\insta-site\app\components\common\DPGalleryTemplate.tsx`](file:///d:/biosstyle/insta-site/app/components/common/DPGalleryTemplate.tsx) and DP card components.
- **Changes:** Set `priority={true}` on the first 2 images rendered in the grid so mobile browsers fetch them immediately without waiting for hydration.
- **Falsification Metric:** Mobile LCP drops from 5.2s to <2.8s.

---

## Phase 3: UX & 404 Recovery (Week 2)

### Task 3.1: Replace "Coming Soon" 404 Page

- **File:** [`d:\biosstyle\insta-site\app\not-found.tsx`](file:///d:/biosstyle/insta-site/app/not-found.tsx)
- **Changes:** Remove the 14-day countdown timer and canvas animation. Implement an intuitive 404 recovery view featuring:
  - "404 - Page Not Found"
  - Instant Search box
  - Direct quick-links to the 4 main hubs:
    - 👑 [Instagram Bios](/bios)
    - 📝 [Captions](/captions)
    - 🖼️ [DP Gallery](/dp)
    - 🛠️ [Downloader Tools](/tools)

---

## Phase 4: Monitoring & Validation Cadence (Ongoing)

- **Daily:** Monitor server health and crawler access logs.
- **Weekly:** Check Google Search Console Search Analytics for CTR progression on `/dp/aesthetic-dp-for-instagram`.
- **Monthly:** Re-run PSI audit for mobile field metrics.
