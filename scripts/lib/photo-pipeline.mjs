/**
 * Photography pipeline core. Pure functions over file paths so it can be
 * unit-tested with synthetic images (tests/unit/photo-pipeline.test.ts).
 *
 * - HEIC/HEIF → decoded with heic-convert (sharp's prebuilt libvips has no HEVC decoder)
 * - EXIF orientation applied, then ALL metadata dropped (EXIF, GPS, XMP, IPTC)
 * - converted to sRGB; optional restrained grade and crop per photo
 * - AVIF + WebP at 480 / 768 / 1200 / 1920 px wide, never upscaled
 * - 320px WebP thumbnail and a 1200×630 social crop for share cards
 */

/** Same rule as lib/photos.ts isPublishable(), minus the "processed" check. */
export function isCleared(entry) {
  return (
    ["approved", "approved-by-owner-brief"].includes(entry.publicationApproval) &&
    ["not-required", "obtained"].includes(entry.thirdPartyConsent) &&
    entry.outstanding.length === 0
  );
}
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const WIDTHS = [480, 768, 1200, 1920];
export const FORMATS = { avif: { quality: 56, effort: 5 }, webp: { quality: 80, effort: 5 } };

/** True for HEIF-family containers (HEIC from iPhones), detected from the bytes, not the extension. */
export function isHeic(buf) {
  if (buf.length < 12 || buf.toString("ascii", 4, 8) !== "ftyp") return false;
  return ["heic", "heix", "hevc", "heim", "heis", "mif1", "msf1"].includes(buf.toString("ascii", 8, 12));
}

/**
 * Decode any supported original into a buffer sharp can read. Exported files
 * often keep a misleading extension (e.g. a JPEG saved as .HEIC), so sniff the content.
 */
export async function decode(file) {
  const input = await fs.readFile(file);
  if (!isHeic(input)) return input;
  const { default: convert } = await import("heic-convert");
  return Buffer.from(await convert({ buffer: input, format: "JPEG", quality: 0.95 }));
}

/**
 * Widths to produce: the standard set up to the source width, plus the source
 * width itself when it is meaningfully larger than the last standard step
 * (so small originals keep their full resolution). Never upscales.
 */
export function targetWidths(sourceWidth) {
  const list = WIDTHS.filter((w) => w <= sourceWidth);
  const last = list[list.length - 1] ?? 0;
  if (sourceWidth > WIDTHS[WIDTHS.length - 1]) return list;
  if (sourceWidth - last >= 64) list.push(sourceWidth);
  return list;
}

/**
 * Process one original. Returns the manifest fields to update.
 * entry: { id, category, crop?: {left,top,width,height}, grade?: {brightness?, saturation?}, focal }
 */
export async function processPhoto(file, entry, publicDir, urlBase = "/images") {
  const decoded = await decode(file);
  // rotate() with no argument applies, then discards, the EXIF orientation.
  let base = sharp(decoded, { failOn: "error" }).rotate().toColourspace("srgb");
  if (entry.crop) base = base.extract(entry.crop);
  if (entry.grade) base = base.modulate({ brightness: entry.grade.brightness ?? 1, saturation: entry.grade.saturation ?? 1 });
  // Materialise once; sharp keeps no metadata unless asked (we never call withMetadata/keepExif).
  const { data, info } = await base.png().toBuffer({ resolveWithObject: true });

  const outDir = path.join(publicDir, entry.category);
  await fs.mkdir(outDir, { recursive: true });
  const widths = targetWidths(info.width);
  const files = [];
  for (const w of widths) {
    for (const [fmt, opts] of Object.entries(FORMATS)) {
      const name = `${entry.id}-${w}.${fmt}`;
      await sharp(data).resize({ width: w, withoutEnlargement: true })[fmt](opts).toFile(path.join(outDir, name));
      files.push(name);
    }
  }
  const thumb = `${entry.id}-thumb.webp`;
  await sharp(data).resize({ width: 320, withoutEnlargement: true }).webp({ quality: 72 }).toFile(path.join(outDir, thumb));

  // Social crop, centred on the desktop focal point.
  const socialDir = path.join(publicDir, "social");
  await fs.mkdir(socialDir, { recursive: true });
  const [fx, fy] = (entry.focal?.desktop ?? "50% 50%").split(" ").map((v) => parseFloat(v) / 100);
  const social = `${entry.id}-1200x630.jpg`;
  await sharp(data)
    .resize({ width: 1200, height: 630, fit: "cover", position: focalPosition(fx, fy) })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(socialDir, social));

  return {
    available: true,
    width: info.width,
    height: info.height,
    derivatives: { basePath: `${urlBase}/${entry.category}/${entry.id}`, widths, formats: Object.keys(FORMATS), thumb, social: `${urlBase}/social/${social}` },
  };
}

/** Map a focal point to the nearest sharp gravity. */
function focalPosition(x, y) {
  const v = y < 0.34 ? "north" : y > 0.66 ? "south" : "";
  const h = x < 0.34 ? "west" : x > 0.66 ? "east" : "";
  return v && h ? `${v}${h}` : v || h || "centre";
}

/** True when a derivative carries no EXIF/GPS/XMP/IPTC. */
export async function isMetadataFree(file) {
  const m = await sharp(file).metadata();
  return !m.exif && !m.xmp && !m.iptc;
}
