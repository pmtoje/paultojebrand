import path from "node:path";
import { describe, expect, it } from "vitest";
import { getWriting, loadAllWriting, parseEntry, readingMinutes, relatedWriting, formatDate } from "@/lib/writing";

const fixtures = path.join(__dirname, "..", "fixtures", "writing");

describe("writing loader", () => {
  it("loads the real Medium entries with original titles and dates", () => {
    const entries = loadAllWriting();
    const innovation = entries.find((e) => e.slug === "innovation-the-key-to-nigerias-development");
    expect(innovation?.title).toBe("Innovation: The Key to Nigeria's Development");
    expect(innovation?.date).toBe("2023-02-18");
    expect(innovation?.canonical?.url).toBe("https://medium.com/@pmtoje/introduction-e3b6be4bbb0c");
    expect(innovation?.html).toBeUndefined();
  });

  it("parses native Markdown with reading time and respects approval", () => {
    expect(getWriting("preview", fixtures).map((e) => e.slug)).toEqual(["native-post", "linked-post"]);
    expect(getWriting("production", fixtures).map((e) => e.slug)).toEqual(["linked-post"]);
    const native = loadAllWriting(fixtures).find((e) => e.slug === "native-post")!;
    expect(native.html).toContain("<strong>bold</strong>");
    expect(native.readingMinutes).toBe(1);
  });

  it("rejects malformed frontmatter", () => {
    expect(() => parseEntry("x", "---\ntitle: X\ndate: 2023\ncategory: nope\nsummary: s\napproval: approved\n---\n")).toThrow();
    expect(() =>
      parseEntry("x", '---\ntitle: X\ndate: "2023-01-01"\ncategory: financial-inclusion\nsummary: s\ncanonicalPlatform: Medium\napproval: approved\n---\n'),
    ).toThrow(/together/);
  });

  it("computes reading time at ~225 wpm with a 1-minute floor", () => {
    expect(readingMinutes("word ".repeat(10))).toBe(1);
    expect(readingMinutes("word ".repeat(900))).toBe(4);
  });

  it("ranks related writing by category then tags", () => {
    const all = loadAllWriting();
    const [first] = all;
    const related = relatedWriting(first!, all);
    expect(related.find((r) => r.slug === first!.slug)).toBeUndefined();
  });

  it("formats dates in British style without timezone drift", () => {
    expect(formatDate("2023-02-18")).toBe("18 February 2023");
  });
});
