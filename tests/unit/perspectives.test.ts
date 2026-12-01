import path from "node:path";
import { describe, expect, it } from "vitest";
import { featuredPerspective, formatDate, getPerspectives, isLive, loadAllPerspectives, parseEntry, readingMinutes, relatedPerspectives } from "@/lib/perspectives";

const fixtures = path.join(__dirname, "..", "fixtures", "perspectives");

describe("perspectives loader", () => {
  it("keeps the real Medium essays with original titles, dates and links", () => {
    const entries = loadAllPerspectives();
    const innovation = entries.find((e) => e.slug === "innovation-the-key-to-nigerias-development");
    expect(innovation?.title).toBe("Innovation: The Key to Nigeria's Development");
    expect(innovation?.date).toBe("2023-02-18");
    expect(innovation?.canonical?.url).toBe("https://medium.com/@pmtoje/introduction-e3b6be4bbb0c");
    expect(innovation?.html).toBeUndefined();
    expect(innovation?.state).toBe("published");
  });

  it("the AI-drafted essay is published only because Paul approved it", () => {
    const essay = loadAllPerspectives().find((e) => e.slug === "writing-the-rulebook-first")!;
    expect(essay.state).toBe("published");
    expect(getPerspectives("production").map((e) => e.slug)).toContain("writing-the-rulebook-first");
  });

  it("applies the editorial workflow: review hidden, past-dated scheduled shown in production", () => {
    expect(getPerspectives("preview", fixtures).map((e) => e.slug)).toEqual(["scheduled-post", "native-post", "linked-post"]);
    expect(getPerspectives("production", fixtures).map((e) => e.slug)).toEqual(["scheduled-post", "linked-post"]);
    const native = loadAllPerspectives(fixtures).find((e) => e.slug === "native-post")!;
    expect(native.html).toContain("<strong>bold</strong>");
    expect(native.readingMinutes).toBe(1);
  });

  it("scheduled pieces go live only on or after their date", () => {
    expect(isLive("scheduled", "2030-01-01", "2026-12-01")).toBe(false);
    expect(isLive("scheduled", "2026-12-01", "2026-12-01")).toBe(true);
    expect(isLive("review", undefined, "2026-12-01")).toBe(false);
    expect(isLive("published", undefined)).toBe(true);
  });

  it("rejects malformed frontmatter", () => {
    expect(() => parseEntry("x", "---\ntitle: X\ndate: 2023\ncategory: nope\nkind: essay\nsummary: s\nstate: published\n---\n")).toThrow();
    expect(() =>
      parseEntry("x", '---\ntitle: X\ndate: "2023-01-01"\ncategory: leadership\nkind: essay\nsummary: s\ncanonicalPlatform: Medium\nstate: published\n---\n'),
    ).toThrow(/together/);
    expect(() => parseEntry("x", '---\ntitle: X\ndate: "2023-01-01"\ncategory: leadership\nkind: essay\nsummary: s\nstate: scheduled\n---\n')).toThrow(/publishAt/);
  });

  it("computes reading time at ~225 wpm with a 1-minute floor", () => {
    expect(readingMinutes("word ".repeat(10))).toBe(1);
    expect(readingMinutes("word ".repeat(900))).toBe(4);
  });

  it("chooses a featured piece and ranks related pieces without the piece itself", () => {
    const all = loadAllPerspectives();
    expect(featuredPerspective(all)?.slug).toBe("writing-the-rulebook-first");
    const related = relatedPerspectives(all[0]!, all);
    expect(related.find((r) => r.slug === all[0]!.slug)).toBeUndefined();
  });

  it("formats dates in British style without timezone drift", () => {
    expect(formatDate("2023-02-18")).toBe("18 February 2023");
  });
});
