import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const appDir = path.join(root, "app");

const pages = [];

function extractField(str, fieldName) {
  if (!str) return null;
  // Match double quotes (handles single quotes inside)
  const dbl = str.match(new RegExp(`${fieldName}:\\s*"([^"\\\\]*(?:\\\\.[^"\\\\]*)*)"`));
  if (dbl) return dbl[1].replace(/\\"/g, '"');
  // Match single quotes (handles double quotes inside)
  const sgl = str.match(new RegExp(`${fieldName}:\\s*'([^'\\\\]*(?:\\\\.[^'\\\\]*)*)'`));
  if (sgl) return sgl[1].replace(/\\'/g, "'");
  // Match template literals
  const btk = str.match(new RegExp(`${fieldName}:\\s*\`([^\`\\\\]*(?:\\\\.[^\`\\\\]*)*)\``));
  if (btk) return btk[1];
  return null;
}

function scanPages(dir, relRoute = "") {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (entry.name.startsWith("_") || entry.name.startsWith(".") || entry.name === "api")
        continue;
      scanPages(path.join(dir, entry.name), relRoute + "/" + entry.name);
    } else if (entry.name === "page.tsx") {
      const fullPath = path.join(dir, entry.name);
      const content = fs.readFileSync(fullPath, "utf-8");

      const dataPath = path.join(dir, "data.ts");
      let dataContent = "";
      if (fs.existsSync(dataPath)) {
        dataContent = fs.readFileSync(dataPath, "utf-8");
      }

      // Extract title from page or data
      let title = null;
      const pageTitle = extractField(content, "title");
      const metaBlockMatch = dataContent.match(/(?:pageMetadata|meta|[a-zA-Z]*HubMeta)\s*=\s*\{[\s\S]*?\n\};?/) ||
                             dataContent.match(/meta:\s*\{[\s\S]*?\n\s*\},/);
      const dataMetaBlock = metaBlockMatch ? metaBlockMatch[0] : dataContent;
      const dataTitle = extractField(dataMetaBlock, "title");

      if (pageTitle && !pageTitle.includes("pageData") && !pageTitle.includes("meta")) {
        title = pageTitle;
      } else if (dataTitle) {
        title = dataTitle;
      } else if (pageTitle) {
        title = pageTitle;
      }

      // Extract description
      let desc = null;
      const pageDesc = extractField(content, "description");
      const dataDesc = extractField(dataMetaBlock, "description");

      if (pageDesc && !pageDesc.includes("pageData") && !pageDesc.includes("meta")) {
        desc = pageDesc;
      } else if (dataDesc) {
        desc = dataDesc;
      } else if (pageDesc) {
        desc = pageDesc;
      }

      // Canonical
      const canMatch =
        content.match(/canonical:\s*["'`]([^"'`]+)["'`]/) ||
        dataContent.match(/canonical:\s*["'`]([^"'`]+)["'`]/);

      // Schema check
      const hasJsonLd =
        content.includes("application/ld+json") ||
        content.includes("JsonLdScript") ||
        content.includes("generateDPJsonLd") ||
        content.includes("generateContentJsonLd");
      const hasMicrodata = content.includes("itemScope");

      // Headings
      const h1Count = (content.match(/<h1[\s>]/gi) || []).length;
      const h2Count =
        (content.match(/<h2[\s>]/gi) || []).length +
        (dataContent.match(/title:\s*["'`]/gi) || []).length;

      // Word count estimate
      const totalWords = (content + " " + dataContent)
        .replace(/<[^>]+>/g, " ")
        .split(/\s+/)
        .filter(Boolean).length;

      pages.push({
        route: relRoute || "/",
        title: title || "",
        titleLen: title ? title.length : 0,
        desc: desc || "",
        descLen: desc ? desc.length : 0,
        canonical: canMatch ? canMatch[1] : null,
        hasSchema: hasJsonLd || hasMicrodata,
        h1Count,
        h2Count,
        totalWords,
      });
    }
  }
}

scanPages(appDir);

console.log(`Total Pages Crawled: ${pages.length}`);

// Category breakdown
const longTitles = pages.filter((p) => p.titleLen > 60);
const shortTitles = pages.filter((p) => p.titleLen > 0 && p.titleLen < 35);
const missingTitles = pages.filter((p) => !p.titleLen);

const longDesc = pages.filter((p) => p.descLen > 160);
const shortDesc = pages.filter((p) => p.descLen > 0 && p.descLen < 110);
const missingDesc = pages.filter((p) => !p.descLen);

const missingCanonical = pages.filter((p) => !p.canonical && p.route !== "/");
const missingSchema = pages.filter((p) => !p.hasSchema);
const multipleH1 = pages.filter((p) => p.h1Count > 1);

console.log("\n--- TITLE AUDIT ---");
console.log(
  `Optimal (35-60 chars): ${pages.length - longTitles.length - shortTitles.length - missingTitles.length}`
);
console.log(`Long (>60 chars - Truncation risk): ${longTitles.length}`);
console.log(`Short (<35 chars): ${shortTitles.length}`);
console.log(`Missing Title: ${missingTitles.length}`);

console.log("\n--- META DESCRIPTION AUDIT ---");
console.log(
  `Optimal (110-160 chars): ${pages.length - longDesc.length - shortDesc.length - missingDesc.length}`
);
console.log(`Long (>160 chars - SERP snippet clipping): ${longDesc.length}`);
console.log(`Short (<110 chars): ${shortDesc.length}`);
console.log(`Missing Description: ${missingDesc.length}`);

console.log("\n--- TECHNICAL & STRUCTURE AUDIT ---");
console.log(`Missing Canonical: ${missingCanonical.length}`);
console.log(`Missing Schema (JSON-LD or Microdata): ${missingSchema.length}`);
console.log(`Multiple H1s: ${multipleH1.length}`);

console.log("\nTop 5 Longest Titles:");
longTitles
  .slice(0, 5)
  .forEach((p) => console.log(`  - [${p.route}] (${p.titleLen} chars): "${p.title}"`));

console.log("\nTop 5 Longest Descriptions:");
longDesc
  .slice(0, 5)
  .forEach((p) =>
    console.log(`  - [${p.route}] (${p.descLen} chars): "${p.desc.slice(0, 70)}..."`)
  );

// Write full audit data to JSON
fs.writeFileSync(path.join(root, "scripts", "page-seo-audit.json"), JSON.stringify(pages, null, 2));
console.log("\nWrote full audit dataset to scripts/page-seo-audit.json");
