import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

// Disable Sharp disk cache to avoid Windows file locks
sharp.cache(false);

const root = process.cwd();
const publicDir = path.join(root, "public");

async function processImage(file) {
  const rel = path.relative(publicDir, file).replace(/\\/g, "/");
  const ext = path.extname(file).toLowerCase();

  // Skip SVGs and non-image files
  if (
    ext === ".svg" ||
    ext === ".ico" ||
    ext === ".txt" ||
    ext === ".html" ||
    ext === ".json" ||
    ext === ".webmanifest"
  ) {
    return { skipped: true, rel };
  }

  try {
    const inputBuffer = fs.readFileSync(file);
    const origSize = inputBuffer.length;

    const meta = await sharp(inputBuffer).metadata();
    let transform = sharp(inputBuffer);

    // 1. Bound maximum dimensions to 1080px (for DP images and banners)
    if (meta.width && (meta.width > 1080 || meta.height > 1080)) {
      transform = transform.resize({
        width: 1080,
        height: 1080,
        fit: "inside",
        withoutEnlargement: true,
      });
    }

    let buffer;
    if (ext === ".webp") {
      buffer = await transform
        .webp({
          quality: 82,
          effort: 5,
          smartSubsample: true,
        })
        .toBuffer();
    } else if (ext === ".png") {
      buffer = await transform
        .png({
          compressionLevel: 9,
          effort: 6,
          quality: 82,
        })
        .toBuffer();
    } else if (ext === ".jpg" || ext === ".jpeg") {
      buffer = await transform
        .jpeg({
          quality: 82,
          mozjpeg: true,
        })
        .toBuffer();
    }

    if (buffer && buffer.length < origSize) {
      fs.writeFileSync(file, buffer);
      const savedBytes = origSize - buffer.length;
      return {
        optimized: true,
        rel,
        origSize,
        newSize: buffer.length,
        savedBytes,
        origKB: (origSize / 1024).toFixed(1),
        newKB: (buffer.length / 1024).toFixed(1),
        pct: ((savedBytes / origSize) * 100).toFixed(1),
      };
    } else {
      return {
        optimized: false,
        rel,
        origSize,
        newSize: origSize,
        savedBytes: 0,
      };
    }
  } catch (err) {
    console.error(`Failed to process ${rel}:`, err.message);
    return { error: true, rel, err: err.message };
  }
}

async function main() {
  console.log("=== EXECUTING SEO IMAGE COMPRESSION PIPELINE ===");

  const files = [];
  function scan(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scan(full);
      } else if (/\.(webp|png|jpe?g)$/i.test(entry.name)) {
        files.push(full);
      }
    }
  }
  scan(publicDir);

  console.log(`Discovered ${files.length} candidate images for optimization.`);

  let totalOrigBytes = 0;
  let totalNewBytes = 0;
  let optimizedCount = 0;
  const significantSaves = [];

  // Sequential batch processing to ensure reliable disk I/O on Windows
  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    const res = await processImage(f);

    if (!res.skipped && !res.error) {
      totalOrigBytes += res.origSize || 0;
      totalNewBytes += res.newSize || 0;
      if (res.optimized) {
        optimizedCount++;
        if (res.savedBytes > 25 * 1024) {
          significantSaves.push(res);
        }
      }
    }
    if ((i + 1) % 25 === 0 || i + 1 === files.length) {
      console.log(`Progress: ${i + 1} / ${files.length} processed...`);
    }
  }

  const savedBytes = totalOrigBytes - totalNewBytes;
  const savedMB = (savedBytes / (1024 * 1024)).toFixed(2);
  const origMB = (totalOrigBytes / (1024 * 1024)).toFixed(2);
  const newMB = (totalNewBytes / (1024 * 1024)).toFixed(2);
  const pct = totalOrigBytes > 0 ? ((savedBytes / totalOrigBytes) * 100).toFixed(1) : 0;

  console.log("\n=== OPTIMIZATION COMPLETE ===");
  console.log(`Original Asset Footprint: ${origMB} MB`);
  console.log(`Optimized Asset Footprint: ${newMB} MB`);
  console.log(`Bandwidth Saved: ${savedMB} MB (${pct}% reduction across public repository)`);
  console.log(`Files Optimized: ${optimizedCount} / ${files.length}`);

  if (significantSaves.length > 0) {
    console.log("\nTop Image Reductions (>25KB saved each):");
    significantSaves
      .sort((a, b) => b.savedBytes - a.savedBytes)
      .slice(0, 15)
      .forEach((s) => {
        console.log(`  - ${s.rel}: ${s.origKB} KB -> ${s.newKB} KB (-${s.pct}%)`);
      });
  }
}

main().catch(console.error);
