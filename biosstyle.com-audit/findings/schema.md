# Specialist Finding: Schema & Structured Data

**Category Score:** 90 / 100 (Weight: 10%)  
**Specialist:** `seo-schema`

---

## 1. Current Implementation Status

BiosStyle features an advanced Schema.org graph implemented via custom utilities:

1. **Sitewide WebSite & Sitelinks SearchBox:**
   - Declared in `app/layout.tsx`.
   - Includes `potentialAction: SearchAction` targeting `https://www.biosstyle.com/search?q={search_term_string}`.
2. **Spoke Collection Pages (`ContentCollectionTemplate.tsx`):**
   - Renders unified `@graph` JSON-LD structure:
     - `@type: CollectionPage`
     - `@type: Organization` (with official logo and Pinterest sameAs)
     - `@type: BreadcrumbList` (Home > Section > Page)
     - `@type: ItemList` (Indexed bio/caption items)
     - `@type: FAQPage` (Frequently Asked Questions)
3. **DP Galleries (`DPGalleryTemplate.tsx`):**
   - Renders `<figure itemScope itemType="https://schema.org/ImageObject">`.
   - Includes `license` and `acquireLicensePage` microdata for Google Images **"Licensable"** rich badge.

---

## 2. Validation & Rich Snippet Opportunities

| Entity Type                   |          Current Coverage          |      Status      | Recommendation                                       |
| ----------------------------- | :--------------------------------: | :--------------: | ---------------------------------------------------- |
| **WebSite + SearchAction**    |        Sitewide (57 pages)         |    ✅ Active     | Tested and valid.                                    |
| **Organization**              |              Sitewide              |    ✅ Active     | Links to official social profiles.                   |
| **CollectionPage & ItemList** |            Spoke pages             |    ✅ Active     | Valid graph; feeds carousel indexing.                |
| **FAQPage**                   |            Spoke pages             |    ✅ Active     | Rich result accordion eligible.                      |
| **ImageObject (Licensable)**  |            All DP items            |    ✅ Active     | Qualifies for Google Images badge.                   |
| **Hub Pages Schema**          | `/bios`, `/captions`, `/usernames` | ⚠️ Missing Graph | Add dedicated CollectionPage schema.                 |
| **Downloader Tools Schema**   |    `/tools/*` downloader pages     | ⚠️ Missing Graph | Add `SoftwareApplication` / `WebApplication` schema. |

---

## 3. Recommended Code Additions

### A. SoftwareApplication Schema for Downloaders

Add to `/tools/instagram-video-downloader`, `/tools/instagram-photo-downloader`, etc.:

```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Instagram Video Downloader",
  "url": "https://www.biosstyle.com/tools/instagram-video-downloader",
  "applicationCategory": "MultimediaApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires JavaScript. Requires HTML5.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
}
```
