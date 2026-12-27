/**
 * Draws the 1200×630 link-preview pictures in public/assets/og and the app icons.
 * Text and photos come from src/content/og-cards.json. Run again after changing that file:
 *   npm run build && npm run og
 * Needs Google Chrome (set CHROME to its path if it is not in the usual Mac location).
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const cards = JSON.parse(readFileSync(path.join(root, "src/content/og-cards.json"), "utf8"));
const out = path.join(root, "public/assets/og");
const tmp = mkdtempSync(path.join(tmpdir(), "ryflo-og-"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// the site's own fonts, as downloaded by the build
const cssDir = path.join(root, ".next/static/chunks");
const media = pathToFileURL(path.join(root, ".next/static/media")).href;
const fonts = readdirSync(cssDir)
  .filter((f) => f.endsWith(".css"))
  .flatMap((f) => readFileSync(path.join(cssDir, f), "utf8").match(/@font-face\s*{[^}]*}/g) ?? [])
  .join("\n")
  .replaceAll("../media", media);
if (!fonts.includes("Fraunces")) throw new Error("Fonts not found. Run `npm run build` first.");

function shoot(html, width, height) {
  const page = path.join(tmp, "page.html");
  const png = path.join(tmp, "page.png");
  writeFileSync(page, html);
  execFileSync(chrome, ["--headless=new", "--allow-file-access-from-files", "--hide-scrollbars", "--force-device-scale-factor=1", "--default-background-color=00000000", `--user-data-dir=${path.join(tmp, "profile")}`, `--window-size=${width},${height}`, "--virtual-time-budget=3000", `--screenshot=${png}`, pathToFileURL(page).href], { stdio: "ignore", timeout: 60000 });
  return readFileSync(png);
}

const cardHtml = (c) => `<!doctype html><meta charset="utf-8"><style>${fonts}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;background:#fadcf0;color:#580b1d;position:relative;font-family:"DM Sans"}
.ring{position:absolute;left:574px;top:-10px;width:700px;height:650px;border-radius:325px 0 0 325px;background:linear-gradient(160deg,#ff9ed2,#c7b6ff 35%,#9fe7ff 65%,#ffe9a8)}
.photo{position:absolute;left:588px;top:0;width:612px;height:630px;border-radius:315px 0 0 315px;background:#fff8f2 url("${pathToFileURL(path.join(root, "public/assets", `${c.image}.webp`)).href}") ${c.position ?? "50% 25%"}/${c.zoom ?? "cover"} no-repeat}
.brand{position:absolute;left:64px;top:52px;font:italic 400 58px/1 Fraunces;letter-spacing:-.04em}
.text{position:absolute;left:64px;bottom:64px}
h1{font:400 104px/.98 Fraunces;font-variation-settings:"SOFT" 100;letter-spacing:-.035em;white-space:nowrap;width:max-content}
.eyebrow{margin-top:28px;font-size:25px;font-weight:500;white-space:nowrap}
</style><div class="ring"></div><div class="photo"></div><p class="brand">Ryflo</p>
<div class="text"><h1>${esc(c.title)}<br><em>${esc(c.accent)}</em></h1><p class="eyebrow">${esc(c.eyebrow)}</p></div>
<script>const h=document.querySelector("h1");document.fonts.ready.then(()=>{let s=104;while(h.scrollWidth>478&&s>40)h.style.fontSize=--s+"px"})</script>`;

try {
  mkdirSync(out, { recursive: true });
  for (const [name, card] of Object.entries(cards)) {
    await sharp(shoot(cardHtml(card), 1200, 630)).flatten({ background: "#fadcf0" }).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(out, `${name}.jpg`));
    console.log(name);
  }
  // phones and older browsers need a PNG version of icon.svg
  const svg = readFileSync(path.join(root, "src/app/icon.svg"), "utf8").replace('rx="16"', 'rx="0"');
  const icon = shoot(`<style>body{margin:0}svg{display:block;width:512px;height:512px}</style>${svg}`, 512, 512);
  await sharp(icon).resize(180, 180).png().toFile(path.join(root, "src/app/apple-icon.png"));
  const round = shoot(`<style>body{margin:0}svg{display:block;width:512px;height:512px}</style>${readFileSync(path.join(root, "src/app/icon.svg"), "utf8")}`, 512, 512);
  const png = await sharp(round).resize(48, 48).png().toBuffer();
  // a .ico file is a 22-byte header followed by the PNG
  const head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(1, 4);
  head.writeUInt8(48, 6);
  head.writeUInt8(48, 7);
  head.writeUInt16LE(1, 10);
  head.writeUInt16LE(32, 12);
  head.writeUInt32LE(png.length, 14);
  head.writeUInt32LE(22, 18);
  writeFileSync(path.join(root, "src/app/favicon.ico"), Buffer.concat([head, png]));
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
