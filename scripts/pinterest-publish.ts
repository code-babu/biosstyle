/**
 * Pinterest API v5 Auto-Publishing Engine
 *
 * Usage:
 *   npx tsx scripts/pinterest-publish.ts --dry-run
 *   npx tsx scripts/pinterest-publish.ts --limit 5
 *   npx tsx scripts/pinterest-publish.ts --category couple-dp
 *
 * Environment Variables (.env.local):
 *   PINTEREST_ACCESS_TOKEN=your_token_here
 *   PINTEREST_BOARD_ID=your_default_board_id_here
 */

import * as fs from "fs";
import * as path from "path";
import { getPinterestFeedItems, PinterestFeedItem } from "../app/lib/pinterestFeed";

const SYNC_LOG_PATH = path.join(process.cwd(), "data", "pinterest-sync-log.json");

interface SyncLog {
  lastSync: string;
  publishedPins: Record<
    string,
    {
      pinId?: string;
      title: string;
      publishedAt: string;
      link: string;
    }
  >;
}

function loadSyncLog(): SyncLog {
  try {
    if (fs.existsSync(SYNC_LOG_PATH)) {
      return JSON.parse(fs.readFileSync(SYNC_LOG_PATH, "utf-8"));
    }
  } catch {
    console.warn("Could not read sync log, initializing new one.");
  }
  return { lastSync: "", publishedPins: {} };
}

function saveSyncLog(log: SyncLog) {
  const dir = path.dirname(SYNC_LOG_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(SYNC_LOG_PATH, JSON.stringify(log, null, 2), "utf-8");
}

async function publishPinToPinterest(
  item: PinterestFeedItem,
  accessToken: string,
  boardId: string
): Promise<string> {
  const url = "https://api.pinterest.com/v5/pins";

  const payload = {
    title: item.title.slice(0, 100),
    description: item.description.slice(0, 500),
    link: item.link,
    board_id: boardId,
    media_source: {
      source_type: "image_url",
      url: item.imageUrl,
    },
  };

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Pinterest API Error [${res.status}]: ${errorText}`);
  }

  const data = await res.json();
  return data.id;
}

async function main() {
  const args = process.argv.slice(2);
  const isDryRun = args.includes("--dry-run");

  const limitIndex = args.indexOf("--limit");
  const limit = limitIndex !== -1 && args[limitIndex + 1] ? parseInt(args[limitIndex + 1], 10) : 10;

  const categoryIndex = args.indexOf("--category");
  const categoryFilter =
    categoryIndex !== -1 && args[categoryIndex + 1] ? args[categoryIndex + 1] : undefined;

  console.log("==================================================");
  console.log("📌 BiosStyle Pinterest Auto-Publishing Engine");
  console.log("==================================================");
  console.log(`Mode: ${isDryRun ? "🧪 DRY-RUN (No Pins Created)" : "🚀 LIVE PUBLISH"}`);
  console.log(`Batch Limit: ${limit}`);
  if (categoryFilter) console.log(`Category Filter: ${categoryFilter}`);
  console.log("--------------------------------------------------");

  const token = process.env.PINTEREST_ACCESS_TOKEN;
  const defaultBoardId = process.env.PINTEREST_BOARD_ID;

  if (!isDryRun && (!token || !defaultBoardId)) {
    console.error(
      "❌ Error: PINTEREST_ACCESS_TOKEN and PINTEREST_BOARD_ID must be set in .env.local for live publishing."
    );
    console.log("💡 Tip: You can run with `--dry-run` to preview pins without API credentials.");
    process.exit(1);
  }

  const allItems = getPinterestFeedItems(categoryFilter);
  const syncLog = loadSyncLog();

  const pendingItems = allItems.filter((item) => !syncLog.publishedPins[item.imageUrl]);

  console.log(`Total images cataloged: ${allItems.length}`);
  console.log(`Already published: ${Object.keys(syncLog.publishedPins).length}`);
  console.log(`Pending for publication: ${pendingItems.length}`);
  console.log("--------------------------------------------------");

  const batch = pendingItems.slice(0, limit);

  if (batch.length === 0) {
    console.log("✅ All current images are already synced to Pinterest!");
    return;
  }

  console.log(`Processing batch of ${batch.length} images:\n`);

  for (let i = 0; i < batch.length; i++) {
    const item = batch[i];
    console.log(`[${i + 1}/${batch.length}] 🖼️  ${item.title}`);
    console.log(`    🔗 Destination: ${item.link}`);
    console.log(`    📷 Image: ${item.imageUrl}`);
    console.log(`    📝 Description: ${item.description.slice(0, 120)}...`);

    if (!isDryRun && token && defaultBoardId) {
      try {
        const pinId = await publishPinToPinterest(item, token, defaultBoardId);
        console.log(`    ✅ Created Pin ID: ${pinId}`);
        syncLog.publishedPins[item.imageUrl] = {
          pinId,
          title: item.title,
          publishedAt: new Date().toISOString(),
          link: item.link,
        };
        // Small delay between Pinterest API requests to stay within rate limits
        await new Promise((r) => setTimeout(r, 1500));
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        console.error(`    ❌ Failed to publish: ${message}`);
      }
    } else {
      console.log("    ✨ [Dry-Run] Pin payload formatted and validated.");
    }
    console.log("");
  }

  if (!isDryRun) {
    syncLog.lastSync = new Date().toISOString();
    saveSyncLog(syncLog);
    console.log("💾 Updated sync log in data/pinterest-sync-log.json");
  }

  console.log("==================================================");
  console.log("🎉 Execution finished!");
  console.log("==================================================");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
