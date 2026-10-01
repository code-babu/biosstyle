# Performance & Core Web Vitals Finding: BiosStyle.com

## Audit Measurements (Field & Lab Data)

| Metric                             | Desktop | Mobile    | CWV Target | Assessment                     |
| ---------------------------------- | ------- | --------- | ---------- | ------------------------------ |
| **Lighthouse Score**               | **88**  | **66**    | ≥ 90       | Mobile optimization required   |
| **First Contentful Paint (FCP)**   | 0.6s    | 2.5s      | < 1.8s     | Mobile slow                    |
| **Largest Contentful Paint (LCP)** | 2.0s    | **5.2s**  | < 2.5s     | **Critical Mobile Bottleneck** |
| **Total Blocking Time (TBT)**      | 120ms   | **380ms** | < 200ms    | Needs Improvement              |
| **Cumulative Layout Shift (CLS)**  | 0.018   | **0.007** | < 0.1      | **Passing (Green)**            |

## Root Cause Analysis

1. **AdSense & Tracking Scripts in Root Head:**
   - Script tags for AdSense (`pagead2.googlesyndication.com`) and Microsoft Clarity (`clarity.ms`) execute during initial page load, stealing thread execution time from DOM rendering and image fetching.
2. **Hero Image Lazy Loading:**
   - The primary LCP element on DP gallery pages is the first visible DP card image. Without `priority={true}` on the initial 2 items, Next.js defaults to lazy loading, delaying LCP by up to 2.2 seconds on mobile connections.

## Required Remediation

1. Shift AdSense and Clarity to `strategy="lazyOnload"` in `app/layout.tsx`.
2. Add `priority={true}` to above-the-fold images in `DPGalleryTemplate.tsx`.
3. Ensure all user-uploaded DP images are served in WebP/AVIF format with width/height attributes explicitly defined.
