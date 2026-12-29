// Fetches the photos listed in scripts/photos.list.json from Wikimedia Commons, makes WebP sizes,
// and writes lib/photos.json with alt text and credits. Finished photos are skipped.
// Commons limits how fast scripts may ask, so this goes one by one and waits when it is told to.
// Run: node scripts/photos.mjs [key ...]      RAW=folder keeps the large copies.
import fs from "fs";
import path from "path";
import sharp from "sharp";
const list = JSON.parse(fs.readFileSync("scripts/photos.list.json", "utf8")), out = "lib/photos.json", RAW = process.env.RAW;
const db = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, "utf8")) : {}, UA = { "User-Agent": "photo-fetch/1.0 (script)" };
const strip = (s) => (s || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&#0?39;/g, "'").replace(/\s+/g, " ").trim(), nap = (t) => new Promise((r) => setTimeout(r, t));
const get = async (u, o = {}) => { let why = ""; for (let k = 0; k < 6; k++) { try { const r = await fetch(u, { ...o, headers: { ...UA, ...o.headers }, signal: AbortSignal.timeout(40000) }); if (r.ok) return r; why = r.status; await nap(1000 * (+r.headers.get("retry-after") || 8 * (k + 1))); } catch (e) { why = e.message; await nap(3000); } } throw new Error(why + " " + u.slice(0, 90)); };
const only = process.argv.slice(2), jobs = Object.entries(list).filter(([k]) => (only.length ? only.includes(k) : !db[k]));
const info = {};
for (const wide of [0, 1]) { const l = jobs.filter(([, v]) => !!v.wide === !!wide); if (!l.length) continue;
  const j = await (await get("https://commons.wikimedia.org/w/api.php", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ action: "query", format: "json", formatversion: "2", titles: l.map(([, v]) => "File:" + v.file).join("|"), prop: "imageinfo", iiprop: "url|size|extmetadata", iiextmetadatafilter: "LicenseShortName|LicenseUrl|Artist", iiurlwidth: wide ? "3840" : "1920" }) })).json();
  const norm = Object.fromEntries((j.query.normalized ?? []).map((n) => [n.from, n.to])); for (const [k, v] of l) { const t = "File:" + v.file, p = j.query.pages.find((x) => x.title === (norm[t] ?? t)); info[k] = p?.imageinfo?.[0]; if (!info[k]) console.log("NOT FOUND", k); } await nap(1500); }
for (const [key, it] of jobs) { const i = info[key]; if (!i) continue;
  try {
    const m = i.extmetadata, f = RAW && path.join(RAW, key + ".jpg"); let raw = f && fs.existsSync(f) ? fs.readFileSync(f) : null;
    if (!raw) { raw = Buffer.from(await (await get(i.thumburl)).arrayBuffer()); if (f) fs.writeFileSync(f, raw); await nap(500); }
    let img = await sharp(raw).rotate().toBuffer(), z = await sharp(img).metadata();
    if (it.crop) { const [x, y, w, h] = it.crop; img = await sharp(img).extract({ left: Math.round(x * z.width), top: Math.round(y * z.height), width: Math.round(w * z.width), height: Math.round(h * z.height) }).toBuffer(); z = await sharp(img).metadata(); }
    const { width: W, height: H } = z, sizes = [...new Set([480, 960, 1600, ...(it.wide ? [2560] : [])].map((s) => Math.min(s, W)))];
    for (const s of sizes) await sharp(img).resize(s).modulate({ saturation: it.sat ?? 1, brightness: it.bright ?? 1 }).webp({ quality: s > 1200 ? 72 : 77, effort: 5 }).toFile(`public/photos/${key}-${s}.webp`);
    const tiny = await sharp(img).resize(18).webp({ quality: 40 }).toBuffer(), { dominant: d } = await sharp(img).resize(80).stats();
    db[key] = { w: W, h: H, sizes, tone: "#" + [d.r, d.g, d.b].map((v) => v.toString(16).padStart(2, "0")).join(""), tiny: "data:image/webp;base64," + tiny.toString("base64"), alt: it.alt, title: it.file.replace(/\.\w+$/, ""), by: strip(m.Artist?.value).slice(0, 80) || "Unknown", lic: m.LicenseShortName.value, licUrl: m.LicenseUrl?.value ?? "", page: i.descriptionurl };
    fs.writeFileSync(out, JSON.stringify(db, null, 1)); console.log(key, W + "x" + H, db[key].lic, "|", db[key].by);
  } catch (e) { console.log("FAILED", key, e.message); }
}
