// Makes the middle size (1600) of every front and back layer, so ordinary laptop screens do not have to unpack the largest one.
import sharp from "sharp"; import fs from "node:fs";
const L = JSON.parse(fs.readFileSync("lib/layers.json", "utf8")), jobs = Object.entries(L).flatMap(([k, v]) => ["front", "back"].map((s) => [k, s, v.max]));
await Promise.all([0, 1, 2].map(async () => { for (let j; (j = jobs.shift()); ) await sharp(`public/photos/${j[0]}-${j[1]}-${j[2]}.webp`).resize(1600).webp({ quality: j[1] === "back" ? 70 : 80, alphaQuality: 90, effort: 5 }).toFile(`public/photos/${j[0]}-${j[1]}-1600.webp`); }));
