import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const publicDir = path.join(root, "public");

async function main() {
  console.log("=== SEO IMAGE AUDIT ===");

  // 1. Scan public folder images
  const allImages = [];
  function scan(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scan(full);
      } else if (/\.(png|jpe?g|webp|avif|svg)$/i.test(entry.name)) {
        allImages.push(full);
      }
    }
  }
  scan(publicDir);

  console.log(`Total image files in /public: ${allImages.length}`);

  let totalBytes = 0;
  const oversized = [];

  for (const imgPath of allImages) {
    const stat = fs.statSync(imgPath);
    const rel = path.relative(publicDir, imgPath).replace(/\\/g, "/");
    const ext = path.extname(imgPath).toLowerCase();
    totalBytes += stat.size;

    let meta = { width: null, height: null, format: ext.replace(".", "") };
    if (ext !== ".svg") {
      try {
        meta = await sharp(imgPath).metadata();
      } catch (err) {
        console.error(`Error reading ${rel}:`, err.message);
      }
    }

    const item = {
      path: rel,
      sizeBytes: stat.size,
      sizeKB: Math.round((stat.size / 1024) * 10) / 10,
      width: meta.width,
      height: meta.height,
      format: meta.format || ext.replace(".", ""),
    };

    if (stat.size > 200 * 1024) {
      oversized.push(item);
    }
  }

  console.log(`Total size: ${(totalBytes / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`Images > 200KB (Critical threshold): ${oversized.length}`);
  console.log("Top oversized images:");
  oversized.sort((a, b) => b.sizeBytes - a.sizeBytes);
  for (const o of oversized) {
    console.log(`  - ${o.path}: ${o.sizeKB} KB (${o.width}x${o.height}, ${o.format})`);
  }

  // 2. Scan code files for <img> and <Image> usage
  console.log("\n=== COMPONENT & MARKUP AUDIT ===");
  const appDir = path.join(root, "app");
  const codeFiles = [];
  function scanCode(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scanCode(full);
      } else if (/\.(tsx|ts|jsx|js)$/i.test(entry.name)) {
        codeFiles.push(full);
      }
    }
  }
  scanCode(appDir);

  let totalImgTags = 0;
  let totalNextImages = 0;
  const issues = [];

  for (const f of codeFiles) {
    const rel = path.relative(root, f).replace(/\\/g, "/");
    const content = fs.readFileSync(f, "utf-8");

    // Check <Image>
    const nextImageMatches = content.matchAll(/<Image\s+([^>]+)>/gs);
    for (const match of nextImageMatches) {
      totalNextImages++;
      const tagContent = match[1];
      const hasAlt = /alt=/.test(tagContent);
      const hasWidthHeight = /width=/.test(tagContent) && /height=/.test(tagContent);
      const hasFill = /fill(\s*=\s*\{?true\}?|\s+|$)/.test(tagContent);
      const hasSizes = /sizes=/.test(tagContent);

      if (!hasAlt) {
        issues.push({ file: rel, type: "<Image> missing alt", snippet: tagContent.slice(0, 50) });
      }
      if (!hasWidthHeight && !hasFill) {
        issues.push({
          file: rel,
          type: "<Image> missing dimensions or fill",
          snippet: tagContent.slice(0, 50),
        });
      }
      if (hasFill && !hasSizes) {
        issues.push({
          file: rel,
          type: "<Image fill> missing sizes prop (affects responsive srcset)",
          snippet: tagContent.slice(0, 50),
        });
      }
    }

    // Check <img>
    const imgMatches = content.matchAll(/<img\s+([^>]+)>/gs);
    for (const match of imgMatches) {
      // ignore regex or scrapers
      if (rel.includes("scraper")) continue;
      totalImgTags++;
      const tagContent = match[1];
      const hasAlt = /alt=/.test(tagContent);
      const hasLoading = /loading=/.test(tagContent);

      if (!hasAlt) {
        issues.push({ file: rel, type: "<img> missing alt", snippet: tagContent.slice(0, 50) });
      }
      if (!hasLoading) {
        issues.push({
          file: rel,
          type: "<img> missing loading attribute",
          snippet: tagContent.slice(0, 50),
        });
      }
    }
  }

  console.log(`Found ${totalNextImages} <Image> tags and ${totalImgTags} <img> tags in code.`);
  console.log(`Code issues detected: ${issues.length}`);

  // 3. Scan DP items in app/dp/data.ts
  console.log("\n=== DP DATA ITEMS AUDIT ===");
  const dataTsPath = path.join(root, "app", "dp", "data.ts");
  if (fs.existsSync(dataTsPath)) {
    const txt = fs.readFileSync(dataTsPath, "utf-8");
    const urls = [...txt.matchAll(/url:\s*"([^"]*)"/g)].map((m) => m[1]);
    const labels = [...txt.matchAll(/label:\s*"([^"]*)"/g)].map((m) => m[1]);
    const keywords = [...txt.matchAll(/keyword:\s*"([^"]*)"/g)].map((m) => m[1]);
    console.log(`Total DP image entries in app/dp/data.ts: ${urls.length}`);
    console.log(`Labels: ${labels.length}, Keywords: ${keywords.length}`);

    // Check if any referenced image does not exist on disk
    let missingFiles = 0;
    for (const u of urls) {
      const p = path.join(publicDir, u);
      if (!fs.existsSync(p)) {
        console.log(`Missing file on disk: ${u}`);
        missingFiles++;
      }
    }
    console.log(`Missing files on disk: ${missingFiles}`);
  }
}

main().catch(console.error);
