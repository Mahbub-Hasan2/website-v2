// Run `npm run images` after adding a picture to public/images.
// Saves each picture's size and a tiny blurred preview, shown while the real one loads.
import { readdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const files = readdirSync("public/images", { recursive: true })
  .map((f) => f.replaceAll("\\", "/"))
  .filter((f) => f.endsWith(".webp"))
  .sort();

const data = {};
for (const file of files) {
  const img = sharp(`public/images/${file}`);
  const { width, height, hasAlpha } = await img.metadata();
  const entry = { width, height };
  if (!hasAlpha) {
    const tiny = await img.resize(16).webp({ quality: 30 }).toBuffer();
    entry.blur = `data:image/webp;base64,${tiny.toString("base64")}`;
  }
  data[`/images/${file}`] = entry;
}
writeFileSync("src/data/images.json", `${JSON.stringify(data, null, 2)}\n`);
console.log(`Saved ${files.length} pictures to src/data/images.json`);
