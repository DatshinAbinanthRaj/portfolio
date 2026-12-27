// Downloads the public-domain paintings used on the site from Wikimedia Commons
// and turns them into cropped, graded WebP files in public/art/.
// Runs before every build. Files already present are kept (delete public/art to refresh).
// Set ART_OPTIONAL=1 to continue when the network is unavailable (local work only).
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";
import { art } from "../content/art.mjs";

const OUT = "public/art";
mkdirSync(OUT, { recursive: true });
const UA = "datshinabinanth.com-build/1.0 (https://www.datshinabinanth.com; abinanth28@gmail.com)";
const optional = process.env.ART_OPTIONAL === "1";

async function thumbUrl(title, width) {
  const api = `https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url|extmetadata&iiextmetadatafilter=LicenseShortName&iiurlwidth=${width}&format=json&titles=${encodeURIComponent("File:" + title)}`;
  const r = await fetch(api, { headers: { "User-Agent": UA } });
  if (!r.ok) throw new Error(`API ${r.status} for ${title}`);
  const page = Object.values((await r.json()).query.pages)[0];
  const ii = page.imageinfo?.[0];
  if (!ii) throw new Error(`Not found on Commons: ${title}`);
  const lic = ii.extmetadata?.LicenseShortName?.value || "";
  if (!/public domain|pd/i.test(lic)) throw new Error(`Not public domain (${lic}): ${title}`);
  return ii.thumburl || ii.url;
}

async function get(url) {
  for (let i = 0; i < 4; i++) {
    const r = await fetch(url, { headers: { "User-Agent": UA } });
    if (r.ok) return Buffer.from(await r.arrayBuffer());
    if (r.status === 429 || r.status >= 500) { await new Promise((s) => setTimeout(s, 1500 * (i + 1))); continue; }
    throw new Error(`HTTP ${r.status} ${url}`);
  }
  throw new Error(`Gave up on ${url}`);
}

async function make(item) {
  const file = `${OUT}/${item.id}.webp`;
  if (existsSync(file)) return "kept";
  const src = await get(await thumbUrl(item.title, item.fetchWidth || 1920));
  let img = sharp(src).rotate();
  const meta = await img.metadata();
  if (item.crop) {
    const [x0, y0, x1, y1] = item.crop;
    img = img.extract({ left: Math.round(meta.width * x0), top: Math.round(meta.height * y0), width: Math.round(meta.width * (x1 - x0)), height: Math.round(meta.height * (y1 - y0)) });
  }
  const [w, h] = item.size;
  img = img.resize(w, h, { fit: "cover", position: item.position || "attention" });
  if (item.grey) img = img.grayscale();
  if (item.tone) img = img.modulate({ brightness: item.tone[0], saturation: item.tone[1] });
  await img.webp({ quality: item.quality || 80 }).toFile(file);
  return "made";
}

let failed = 0;
for (const item of art) {
  try {
    const s = await make(item);
    console.log(`art ${s}: ${item.id}`);
    await new Promise((r) => setTimeout(r, 250));
  } catch (e) {
    failed++;
    console.error(`art FAILED: ${item.id}: ${e.message}`);
    if (optional) {
      // local placeholder so layouts can be checked offline (public/art is not committed)
      const [w, h] = item.size;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#2a1d16"/><text x="50%" y="50%" fill="#c9a27a" font-family="monospace" font-size="${Math.max(12, w / 24)}" text-anchor="middle">${item.id}</text></svg>`;
      await sharp(Buffer.from(svg)).webp().toFile(`${OUT}/${item.id}.webp`);
    }
  }
}
writeFileSync(`${OUT}/CREDITS.txt`, art.map((a) => `${a.id}.webp: ${a.caption} — Wikimedia Commons, File:${a.title} (public domain)`).join("\n") + "\n");
if (failed && !optional) { console.error(`${failed} image(s) failed`); process.exit(1); }
console.log(`art ready: ${readdirSync(OUT).length - 1} files`);
