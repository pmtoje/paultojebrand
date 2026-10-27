// One-off: converts selected GOSA demo screenshots (fictional data) to WebP.
// Source: https://github.com/pmtoje/GOSA/tree/main/docs/screenshots
// Run: node scripts/import-gosa-screens.mjs <path-to-gosa-clone>
import sharp from "sharp";
import path from "node:path";

const src = path.join(process.argv[2] ?? "../pmtoje/gosa", "docs/screenshots");
const out = "public/images/work/gosa";
const jobs = [
  ["01-landing.png", "landing.webp", { h: 860 }],
  ["04-staff-today.png", "staff-today.webp", { h: 860 }],
  ["05-policies.png", "policies.webp", { h: 860 }],
  ["06-audit-log.png", "audit-log.webp", { h: 860 }],
  ["12-loan-portfolio.png", "loan-portfolio.webp", { h: 860 }],
  ["14-governance-centre.png", "governance.webp", { h: 860 }],
  ["02-member-home-mobile.png", "member-home-mobile.webp", { h: 844 }],
  ["15-liquidity-mobile.png", "liquidity-mobile.webp", { h: 844 }],
  ["13-loan-offer-mobile.png", "loan-offer-mobile.webp", { h: 844 }],
];
for (const [from, to, { h }] of jobs) {
  const img = sharp(path.join(src, from));
  const { width } = await img.metadata();
  const info = await img.extract({ left: 0, top: 0, width, height: h }).webp({ quality: 82 }).toFile(path.join(out, to));
  console.log(to, info.width, info.height, info.size);
}
