# Mohona: Bangladesh travel guide

An independent travel guide to Bangladesh in English and Bangla. It is not the Bangladesh Tourism Board.

Live: https://001rafsan.github.io/mohona-bangladesh/ (Bangla: https://001rafsan.github.io/mohona-bangladesh/bn/)

"Mohona" ekta sample naam. Ekta jaygay bodlalei hobe: `lib/site.ts` (logo er lekha `components/site/Logo.tsx`, footer er boro lekha `components/site/Footer.tsx`).

## Chalano

```
npm install
npm run dev -- -p 3002      # live, kaj korar somoy
npm run build && npm start  # asol speed e
```

Live server cholar somoy test build dorkar hole: `DIST=.next-check npx next build`. Tahole live ta noshto hobe na.

## GitHub e notun kore live kora

GitHub Pages e kono server nei, tai site ta age plain file e lekha hoy. `main` branch e code, `gh-pages` branch e ready file.

```
node scripts/pages.mjs      # "out" folder e puro site (age npm run dev bondho koro)
bash scripts/publish.sh     # out folder ta gh-pages branch e pathay
```

Onno thikanay nile `OWNER=... REPO=... node scripts/pages.mjs`.

## Duita bhasha

English er thikana `/places`, Bangla r thikana `/bn/places`. Upore `EN | বাং` button ache, jei page e acho oitar i onno bhasha khule.

- Button, heading, choto lekha: `lib/bn/ui.ts` (bame English, dane Bangla)
- Jayga, khabar, utsob, ritu er Bangla: `lib/bn/places.ts`, `lib/bn/food.ts`, `lib/bn/more.ts`
- Chobir Bangla bornona: `lib/bn/alts.ts`
- Notun English lekha dile `python scripts/words.py` chalao, kon ta Bangla hoyni bole dibe
- Boro nam (jaygar ba khabar er `big`) bodlale `node scripts/widths.mjs` ekbar chalao

## Kothay ki ache

| Ki bodlabe | File |
| --- | --- |
| Jayga (17 ta), lekha, kokhon jabe, kivabe jabe | `lib/places.ts` |
| Choy ritu ar tader card | `lib/seasons.ts` |
| 10 ta kaj (B-A-N-G-L-A-D-E-S-H) | `lib/things.ts` |
| Utsob er tarikh (2027) | `lib/festivals.ts` |
| Khabar (16 ta): ki diye toiri, kothay bhalo, kokhon, kivabe khabe | `lib/food.ts` |
| Khabar er map er pin | `lib/food.ts` er niche `homes` |
| Ready route | `lib/routes.ts` |
| Visa, permit, taka, nirapotta, dorkari kotha | `lib/advice.ts` |
| Menu | `lib/site.ts` |
| Rong ar font | `app/globals.css` |

## Animation gulo

- `lib/zoom.ts`: onno page e jawar zoom. Je chobi te click koro, oi chobi boro hoye puro screen hoy, tarpor majhkhan diye notun page khule
- `components/three/sea.ts` ar `components/food/Swim.tsx`: khabar page er dheu ar 3D ilish. Mach kothay thakbe ta protita section er `data-fish="x,y,size,turn,nose"` e lekha
- `components/home/Table.tsx`: gol table ghure, samner plate uthe daray
- `components/home/Fly.tsx`: "Things to do" page er chobir 3D tunnel
- `components/food/Dishes.tsx`: khabar er card ardhek gol kore, samner ta ulte bistarito dekhay
- `app/globals.css` er `rise-3d`, `swing`, `tilt`: scroll e card 3D te uthe, mouse er dike hele
- `components/home/Hero.tsx`: choto card boro hoye puro screen hoy, nam chobir pichon theke othe
- `components/home/Seasons.tsx`: nam dube jay, ondhokar hoy, 4 ta card othe
- `components/three/map.ts`: 3D map
- `components/home/River.tsx`: scroll korle nouka nodi diye chole
- `components/home/Tiger.tsx`: bagh lekhar majhkhan diye hate
- `components/home/Letters.tsx`: 10 ta okkhor er vitore chobi

## Chobi

Sob chobi Wikimedia Commons er, free licence er. Ke tuleche ar kon licence, `/credits` page e lekha ache. Ei page ta rakhte hobe, licence er shorto.

- `scripts/photos.mjs`: list (`scripts/photos.list.json`) theke chobi ane
- `scripts/layers.py`: chobi ke samne ar pichone vag kore
- `scripts/sizes.mjs`: vag kora chobir majhari size banay
- `scripts/ink.py`, `scripts/geo.py`, `scripts/widths.mjs`: chera kagoj, map, okkhor er map
- `scripts/act.mjs`: button, zoom, bhasha, search, back button nije nije test kore
- `scripts/check.mjs`: sob page dui bhashay, koyek ta screen size e check kore (site 3002 te cholte hobe). RAM kom hole bhag kore: `node scripts/check.mjs en 1/2`

## Live korar age

1. Nam, email ar `lib/site.ts` er thikana asol ta dao.
2. Utsob er tarikh, visa fee, Saint Martin ar Sundarban er niyom notun kore milao. Chand dekhe je gulo hoy, segulo te "around" lekha ache.
3. Eta sorkari site na, footer ar About e lekha ache. Oi lekha rekho.
4. Kono backend nei. Trip ta sudhu visitor er browser e thake.
