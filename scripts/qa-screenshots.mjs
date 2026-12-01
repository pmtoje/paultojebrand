#!/usr/bin/env node
/**
 * Captures real screenshots of a running site for visual QA.
 * Usage: node scripts/qa-screenshots.mjs <baseURL> <outDir> [--themes=light,dark] [--routes=/,/about]
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const [base = "http://localhost:3200", out = "qa/screenshots/after"] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const flag = (n, d) => (process.argv.find((a) => a.startsWith(`--${n}=`))?.split("=")[1] ?? d).split(",");
const themes = flag("themes", "light,dark");
const routes = flag("routes", "/,/about,/work,/work/gosa-cooperative-operating-system,/perspectives,/perspectives/writing-the-rulebook-first,/impact,/beyond-the-work,/speaking,/contact");
const viewports = { desktop: { width: 1440, height: 900 }, tablet: { width: 834, height: 1112 }, mobile: { width: 390, height: 844 } };

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const theme of themes) {
  for (const [vpName, vp] of Object.entries(viewports)) {
    const ctx = await browser.newContext({ viewport: vp, colorScheme: theme === "dark" ? "dark" : "light", reducedMotion: "reduce" });
    await ctx.addInitScript((t) => { try { localStorage.setItem("theme", t); } catch {} }, theme);
    const page = await ctx.newPage();
    for (const route of routes) {
      if (vpName !== "desktop" && route !== "/" && theme === "dark") continue; // keep the set focused
      const res = await page.goto(base + route, { waitUntil: "networkidle" }).catch(() => null);
      if (!res || res.status() >= 400) { console.log(`skip ${route} (${res?.status()})`); continue; }
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
      const name = `${vpName}-${theme}-${route === "/" ? "home" : route.slice(1).replace(/\//g, "_")}.png`;
      await page.screenshot({ path: path.join(out, name), fullPage: true });
      console.log(name);
    }
    await ctx.close();
  }
}
await browser.close();
