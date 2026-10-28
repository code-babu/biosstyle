import fs from "fs";
import path from "path";
import { generatePinterestRssXml } from "../app/lib/pinterestFeed";

const CATEGORIES = [
  "aesthetic-dp",
  "girls-dp",
  "couple-dp",
  "hijab-dp",
  "cute-dp",
  "love-dp",
  "sad-dp",
  "boys-dp",
];

const FEEDS_DIR = path.join(process.cwd(), "public", "feeds");

function run() {
  if (!fs.existsSync(FEEDS_DIR)) {
    fs.mkdirSync(FEEDS_DIR, { recursive: true });
  }

  // 1. Generate category-specific static feeds
  for (const cat of CATEGORIES) {
    const xml = generatePinterestRssXml(cat);
    const filePath = path.join(FEEDS_DIR, `${cat}.xml`);
    fs.writeFileSync(filePath, xml, "utf-8");
    console.log(`Generated static feed: public/feeds/${cat}.xml`);
  }

  // 2. Generate all-inclusive static feed
  const allXml = generatePinterestRssXml();
  const allPath = path.join(FEEDS_DIR, "all-dp.xml");
  fs.writeFileSync(allPath, allXml, "utf-8");
  console.log(`Generated static feed: public/feeds/all-dp.xml`);

  console.log("All static Pinterest feeds generated successfully.");
}

run();
