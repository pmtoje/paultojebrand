import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { heroPortraitId, isPublishable, photoState, photos, shouldRender, type PhotoEntry } from "@/lib/photos";

const base = photos.find((p) => p.id === "paul-professional-candid")!;
const ready: PhotoEntry = {
  ...base,
  available: true,
  width: 3000,
  height: 4000,
  outstanding: [],
  derivatives: { basePath: "/images/portraits/x", widths: [480, 768, 1200, 1920], formats: ["avif", "webp"], thumb: "x-thumb.webp", social: "/images/social/x.jpg" },
};

describe("photography manifest", () => {
  it("lists the ten approved photographs, four portrait slots and nine proposals, with unique ids", () => {
    const originals = ["IMG_0281.HEIC", "20200122_082205.jpg", "IMG-20210304-WA0002.jpg", "IMG_1178.PNG", "IMG_3569.JPG", "IMG_0549.HEIC", "IMG_2946.HEIC", "IMG_1118.JPG", "IMG_5740.JPG", "FB_IMG_1575268132591.jpg"];
    const names = photos.map((p) => p.originalFilename);
    for (const o of originals) expect(names).toContain(o);
    expect(new Set(photos.map((p) => p.id)).size).toBe(photos.length);
    expect(photos).toHaveLength(23);
    // Folder-review photos publish only because Paul approved them (1 December 2026), and only solo photos were proposed.
    for (const p of photos.filter((x) => x.source.includes("folder review"))) {
      expect(p.publicationApproval, p.id).toBe("approved");
      expect(p.thirdPartyConsent, p.id).toBe("not-required");
    }
  });

  it("every entry has alt text, a caption, focal points and a category directory", () => {
    const dirs = ["portraits", "career", "community", "culture", "lifestyle", "archive", "social"];
    for (const p of photos) {
      expect(p.alt.length).toBeGreaterThan(15);
      expect(p.caption.length).toBeGreaterThan(3);
      expect(p.focal.desktop).toMatch(/^\d+% \d+%$/);
      expect(p.focal.mobile).toMatch(/^\d+% \d+%$/);
      expect(dirs).toContain(p.category);
    }
  });

  it("photos with identifiable third parties require consent", () => {
    for (const id of ["paul-community-engagement", "paul-stakeholder-engagement", "paul-professional-relationships", "paul-personal-history"]) {
      expect(photos.find((p) => p.id === id)!.thirdPartyConsent).toBe("required");
    }
  });

  it("no photograph is publishable until it is processed and every check clears", () => {
    expect(isPublishable(ready)).toBe(true);
    expect(isPublishable({ ...ready, available: false })).toBe(false);
    expect(isPublishable({ ...ready, outstanding: ["Verify date"] })).toBe(false);
    expect(isPublishable({ ...ready, thirdPartyConsent: "required" })).toBe(false);
    expect(isPublishable({ ...ready, thirdPartyConsent: "obtained" })).toBe(true);
    expect(isPublishable({ ...ready, publicationApproval: "pending" })).toBe(false);
    expect(photoState({ ...ready, outstanding: ["x"] })).toBe("review");
  });

  it("production renders no photo that isn't ready; preview shows labelled placeholders", () => {
    for (const p of photos) {
      if (photoState(p) !== "ready") expect(shouldRender(p, "production")).toBe(false);
      expect(shouldRender(p, "preview")).toBe(true);
    }
    // The approved green-kaftan portrait leads the hero (Paul, 1 December 2026).
    expect(heroPortraitId("production")).toBe("paul-forest-kaftan");
  });

  it("originals are never committed or served", () => {
    const gitignore = fs.readFileSync(path.join(process.cwd(), ".gitignore"), "utf8");
    expect(gitignore).toMatch(/^assets-original\/photography\/\*$/m);
    const publicFiles = fs.readdirSync(path.join(process.cwd(), "public"), { recursive: true }) as string[];
    expect(publicFiles.some((f) => /\.(heic|heif)$/i.test(f) || /^IMG[_-]|^FB_IMG/i.test(path.basename(f)))).toBe(false);
  });

  it("derivatives of uncleared photos live only in the git-ignored _review folder", () => {
    const gitignore = fs.readFileSync(path.join(process.cwd(), ".gitignore"), "utf8");
    expect(gitignore).toMatch(/^public\/images\/_review\/$/m);
    for (const p of photos.filter((x) => x.derivatives && !isPublishable({ ...x, derivatives: x.derivatives }))) {
      expect(p.derivatives!.basePath, p.id).toMatch(/^\/images\/_review\//);
      expect(p.derivatives!.social, p.id).toMatch(/^\/images\/_review\//);
    }
  });
});
