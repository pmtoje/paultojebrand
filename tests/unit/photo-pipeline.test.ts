import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
// @ts-expect-error -- plain ESM script without type declarations
import { isMetadataFree, processPhoto, targetWidths } from "../../scripts/lib/photo-pipeline.mjs";

let dir: string;
let original: string;

beforeAll(async () => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), "photos-"));
  original = path.join(dir, "IMG_TEST.JPG");
  // A synthetic 1600×1000 landscape frame (no people), tagged as rotated 90° and carrying GPS coordinates.
  await sharp({ create: { width: 1600, height: 1000, channels: 3, background: { r: 180, g: 160, b: 120 } } })
    .jpeg()
    .withExif({ IFD0: { Make: "TestCam" }, IFD3: { GPSLatitudeRef: "N", GPSLatitude: "6/1 27/1 0/1", GPSLongitudeRef: "E", GPSLongitude: "3/1 23/1 0/1" } })
    .withMetadata({ orientation: 6 })
    .toFile(original);
});

afterAll(() => fs.rmSync(dir, { recursive: true, force: true }));

describe("photo pipeline", () => {
  it("never upscales and keeps small sources at their own width", () => {
    expect(targetWidths(4000)).toEqual([480, 768, 1200, 1920]);
    expect(targetWidths(1000)).toEqual([480, 768, 1000]);
    expect(targetWidths(800)).toEqual([480, 768]);
    expect(targetWidths(300)).toEqual([300]);
  });

  it("corrects orientation, strips GPS/EXIF, and writes AVIF and WebP derivatives", async () => {
    const before = await sharp(original).metadata();
    expect(before.exif).toBeDefined();
    const pub = path.join(dir, "public");
    const result = await processPhoto(original, { id: "test-photo", category: "portraits", focal: { desktop: "50% 30%", mobile: "50% 30%" } }, pub);

    // EXIF orientation 6 means the stored landscape frame displays as portrait.
    expect(result.width).toBe(1000);
    expect(result.height).toBe(1600);
    expect(result.derivatives.widths).toEqual([480, 768, 1000]);
    for (const w of [480, 768, 1000]) {
      for (const fmt of ["avif", "webp"]) {
        const f = path.join(pub, "portraits", `test-photo-${w}.${fmt}`);
        expect(fs.existsSync(f)).toBe(true);
        expect(await isMetadataFree(f)).toBe(true);
        expect((await sharp(f).metadata()).width).toBe(w);
      }
    }
    const social = path.join(pub, "social", "test-photo-1200x630.jpg");
    const sm = await sharp(social).metadata();
    expect([sm.width, sm.height]).toEqual([1200, 630]);
    expect(sm.exif).toBeUndefined();
  });

  it("applies a crop before resizing (used to remove interface elements from screenshots)", async () => {
    const pub = path.join(dir, "public-crop");
    const result = await processPhoto(original, { id: "cropped", category: "archive", crop: { left: 0, top: 100, width: 900, height: 900 }, focal: { desktop: "50% 50%", mobile: "50% 50%" } }, pub);
    expect([result.width, result.height]).toEqual([900, 900]);
  });
});
