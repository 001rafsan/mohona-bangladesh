# Lists every sentence in the pages that has no Bangla version yet in lib/bn/ui.ts, and every photo without a Bangla description.
import re, glob, json, sys
sys.stdout.reconfigure(encoding="utf-8")
lit = lambda s: json.loads('"' + s.replace("\\'", "'") + '"')
ui = {lit(m) for m in re.findall(r'"((?:[^"\\]|\\.)*)": "', open("lib/bn/ui.ts", encoding="utf8").read())}
miss = []
for f in glob.glob("components/**/*.tsx", recursive=True) + glob.glob("app/**/*.tsx", recursive=True) + glob.glob("lib/*.ts"):
    s = open(f, encoding="utf8").read()
    for m in re.finditer(r"(?<![\w.])(t|tx|say|pageMeta)\(", s):
        i = j = m.end(); d = 1; q = None
        while j < len(s) and d:
            c = s[j]
            if q:
                if c == "\\": j += 1
                elif c == q: q = None
            elif c in "\"`": q = c
            elif c in "([{": d += 1
            elif c in ")]}": d -= 1
            j += 1
        for x in re.findall(r'"((?:[^"\\]|\\.)*)"', s[i:j - 1]):
            v = lit(x)
            if re.search("[A-Za-z]", v) and v[0] != "/" and v not in ui and v not in ("bn", "en"): miss.append((f, v))
alts = set(re.findall(r'(\w+): "', open("lib/bn/alts.ts", encoding="utf8").read()))
for f, v in dict.fromkeys(miss): print(f, "|", v)
for k in json.load(open("lib/photos.json", encoding="utf8")):
    if k not in alts: print("photo |", k)
print("done")
