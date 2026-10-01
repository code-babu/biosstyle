# Schema & Structured Data Finding: BiosStyle.com

## Current Schema Coverage

- **`WebSite`:** Present in root `app/layout.tsx` with `SearchAction` pointing to `/search?q={search_term_string}`.
- **`CollectionPage`:** Injected on gallery and collection pages.
- **`ItemList` + `ImageObject`:** Generated for DP gallery items in `app/lib/dpSchema.ts`.
- **`FAQPage`:** Injected with `Question` and `acceptedAnswer` elements.
- **`BreadcrumbList`:** Present across tools and collections.

## Refactoring Recommendations

1. **Server-Side Generation:**
   Move JSON-LD generation out of `"use client"` templates (`ContentCollectionTemplate`, `DPGalleryTemplate`) into page server components to prevent shipping duplicate schema serialization logic in client JS bundles.
2. **Author & Organization Consistency:**
   Standardize the publisher/author entity to reference a single centralized `Organization` node with consistent `@id: https://www.biosstyle.com/#organization`.
