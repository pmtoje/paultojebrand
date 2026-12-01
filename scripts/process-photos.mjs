#!/usr/bin/env node
/**
 * Processes originals in assets-original/photography/ into public/images/<category>/
 * and updates content/photography-manifest.json.
 *
 *   npm run photos            # process every photo whose original is present
 *   npm run photos -- --check # report status only, write nothing
 */
import fs from "node:fs";
import path from "node:path";
import { isCleared, isMetadataFree, processPhoto } from "./lib/photo-pipeline.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const originals = path.join(root, "assets-original", "photography");
const publicDir = path.join(root, "public", "images");
const manifestPath = path.join(root, "content", "photography-manifest.json");
const checkOnly = process.argv.includes("--check");
// --only=id1,id2 limits processing to those photos (AVIF encoding of 12MP originals is slow).
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const files = fs.existsSync(originals) ? fs.readdirSync(originals) : [];
const find = (name) => name && files.find((f) => f.toLowerCase() === name.toLowerCase());

let processed = 0;
const missing = [];
for (const entry of manifest.photos) {
  if (only && !only.includes(entry.id)) continue;
  // Match the original filename, or any file named after the photo's id (e.g. paul-professional-portrait-1.jpg).
  const file = find(entry.originalFilename) ?? files.find((f) => path.parse(f).name.toLowerCase() === entry.id);
  if (!file) {
    missing.push(`${entry.id} (${entry.originalFilename ?? "file not named"})`);
    continue;
  }
  if (checkOnly) {
    console.log(`found   ${entry.id} ← ${file}`);
    continue;
  }
  entry.outstanding = entry.outstanding.filter((o) => !/not yet (retrieved|supplied)/i.test(o));
  // Photos still awaiting consent or checks go to a git-ignored folder, so a public
  // repository never carries them. Re-run this script once they are cleared.
  const cleared = isCleared(entry);
  const root = cleared ? publicDir : path.join(publicDir, "_review");
  const result = await processPhoto(path.join(originals, file), entry, root, cleared ? "/images" : "/images/_review");
  // Remove copies left in the other location (published vs review), share crops included.
  const other = cleared ? path.join(publicDir, "_review") : publicDir;
  for (const stale of [path.join(other, entry.category), path.join(other, "social")]) {
    for (const f of fs.existsSync(stale) ? fs.readdirSync(stale) : []) if (f.startsWith(`${entry.id}-`)) fs.rmSync(path.join(stale, f));
  }
  const sample = path.join(root, entry.category, `${entry.id}-${result.derivatives.widths[0]}.webp`);
  if (!(await isMetadataFree(sample))) throw new Error(`Metadata survived processing for ${entry.id}`);
  Object.assign(entry, result);
  processed++;
  console.log(`done    ${entry.id}: ${result.width}×${result.height}, ${result.derivatives.widths.join("/")}px${cleared ? "" : " (review: not committed)"}`);
}

if (!checkOnly && processed) {
  manifest.updated = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
}
console.log(`\n${processed} processed, ${missing.length} originals missing:`);
for (const m of missing) console.log(`  missing ${m}`);
