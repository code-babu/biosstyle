// scripts/submit-indexnow.mjs
// Submits all canonical site URLs to the IndexNow protocol (Bing, Yandex, Naver)

const INDEXNOW_KEY = "db5be2f16196415aaa5816b651a82866";
const HOST = "www.biosstyle.com";
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;
const ENDPOINTS = ["https://api.indexnow.org/IndexNow", "https://www.bing.com/indexnow"];

const priorityUrls = [
  "https://www.biosstyle.com",
  "https://www.biosstyle.com/dp",
  "https://www.biosstyle.com/dp/aesthetic-dp-for-instagram",
  "https://www.biosstyle.com/dp/best-dp-for-instagram-for-girls",
  "https://www.biosstyle.com/bios/nepali-bio-for-instagram",
  "https://www.biosstyle.com/bios/quotes-in-hindi-for-instagram-bio",
  "https://www.biosstyle.com/dp/couple-dp-for-instagram",
  "https://www.biosstyle.com/dp/instagram-hijab-dp",
  "https://www.biosstyle.com/dp/instagram-cute-dp",
  "https://www.biosstyle.com/bios/instagram-bio-for-boys-attitude",
  "https://www.biosstyle.com/bios/instagram-bio-for-girls-attitude",
  "https://www.biosstyle.com/bios/instagram-bio-shayari-hindi",
  "https://www.biosstyle.com/bios/instagram-stylish-bio",
  "https://www.biosstyle.com/captions/self-love-captions-for-instagram",
  "https://www.biosstyle.com/tools",
  "https://www.biosstyle.com/tools/instagram-video-downloader",
  "https://www.biosstyle.com/tools/instagram-reel-downloader",
];

async function submit() {
  console.log(
    `[IndexNow] Submitting ${priorityUrls.length} priority URLs to IndexNow endpoints...`
  );
  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: priorityUrls,
  };

  for (const endpoint of ENDPOINTS) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload),
      });
      console.log(`[IndexNow] ${endpoint} -> Status: ${res.status} (${res.statusText})`);
    } catch (err) {
      console.error(`[IndexNow] Error submitting to ${endpoint}:`, err.message);
    }
  }
}

submit();
