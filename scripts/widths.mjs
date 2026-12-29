// Measures the capital letters of Archivo, and the big Bangla words in Anek Bangla, at several widths, so a name can be fitted to the screen without any script in the page.
import { chromium } from "playwright-core"; import fs from "node:fs";
const file = (n) => fs.readFileSync(`node_modules/@fontsource-variable/${n}`).toString("base64"), read = (f) => fs.readFileSync(f, "utf8"), all = (f, k) => [...read(f).matchAll(new RegExp(`\\b${k}: "([^"]*[\\u0980-\\u09ff][^"]*)"`, "g"))].map((m) => m[1]);
const words = [...new Set(["মোহনা", "বাংলাদেশ", ...all("lib/places.ts", "bn"), ...all("lib/bn/places.ts", "big"), ...all("lib/seasons.ts", "bn"), ...all("lib/bn/food.ts", "big")].flatMap((w) => w.split(" ")))];
const b = await chromium.launch({ channel: "chrome" }), p = await b.newPage();
await p.setContent(`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${file("archivo/files/archivo-latin-wdth-normal.woff2")});font-weight:100 900;font-stretch:62% 125%}@font-face{font-family:B;src:url(data:font/woff2;base64,${file("anek-bangla/files/anek-bangla-bengali-wdth-normal.woff2")});font-weight:100 800;font-stretch:75% 125%}span{white-space:pre;position:absolute}</style>`);
const out = await p.evaluate(async (words) => {
  await document.fonts.load("800 100px A"); await document.fonts.load("800 100px B", "ক"); const s = document.createElement("span"); document.body.append(s);
  const go = (font, at, list) => { const r = {}; s.style.font = "800 1000px " + font; for (const w of at) { s.style.fontStretch = w + "%"; for (const c of list) { s.textContent = c; (r[c] ??= []).push(Math.round(s.getBoundingClientRect().width)); } } return r; };
  return [go("A", [62, 80, 100, 125], [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ' "]), go("B", [75, 100, 125], words)];
}, words);
fs.writeFileSync("lib/widths.json", JSON.stringify(out[0])); fs.writeFileSync("lib/widths-bn.json", JSON.stringify(out[1])); console.log(words.length, "words", JSON.stringify(out[1]).slice(0, 300)); await b.close();
