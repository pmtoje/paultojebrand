import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildAtomFeed } from "@/lib/feed";
import { getPerspectives } from "@/lib/perspectives";

const fixtures = path.join(__dirname, "..", "fixtures", "perspectives");
const build = (mode: "preview" | "production") =>
  buildAtomFeed({ entries: getPerspectives(mode, fixtures), siteUrl: "https://example.com", author: "Paul Toje", title: "T & W", subtitle: "S" });

describe("Atom feed", () => {
  it("is well-formed Atom with self link and escaped text", () => {
    const xml = build("preview");
    expect(xml.startsWith('<?xml version="1.0" encoding="utf-8"?>')).toBe(true);
    expect(xml).toContain('<feed xmlns="http://www.w3.org/2005/Atom"');
    expect(xml).toContain('<link rel="self" type="application/atom+xml" href="https://example.com/feed.xml"/>');
    expect(xml).toContain("<title>T &amp; W</title>");
    expect(xml.match(/<entry>/g)).toHaveLength(3);
  });

  it("uses the newest entry's date as the feed's updated time", () => {
    expect(build("preview")).toContain("<updated>2025-01-01T00:00:00Z</updated>");
  });

  it("includes escaped full text for native posts and links link-only posts to the original", () => {
    const xml = build("preview");
    expect(xml).toContain('<content type="html">&lt;h2');
    expect(xml).toContain('<link rel="alternate" href="https://medium.com/@example/linked"/>');
    expect(xml).toContain("<id>https://example.com/perspectives/linked-post</id>");
  });

  it("omits pending entries in production", () => {
    const xml = build("production");
    expect(xml).not.toContain("native-post");
    expect(xml.match(/<entry>/g)).toHaveLength(2);
  });
});
