import concurrent.futures
import json
import os
import re
import time
from gtts import gTTS

# 1. Ensure tones in pinyin.json have zh examples for all 5 tones
with open("src/data/pinyin.json", "r", encoding="utf-8") as f:
    py = json.load(f)

tone_zh = {"má": "麻", "mǎ": "马", "mà": "骂"}
for t in py["tones"]:
    if not t.get("zh") and t["pinyin"] in tone_zh:
        t["zh"] = tone_zh[t["pinyin"]]

with open("src/data/pinyin.json", "w", encoding="utf-8") as f:
    json.dump(py, f, ensure_ascii=False, indent=1)
    f.write("\n")

# 2. Collect all Chinese strings from hsk1.json, pinyin.json, and src/**/*.astro
texts = set()
with open("src/data/hsk1.json", "r", encoding="utf-8") as f:
    for c in json.load(f)["characters"]:
        texts.add(c["char"])


def walk_json(obj):
    if isinstance(obj, dict):
        if "zh" in obj and isinstance(obj["zh"], str) and obj["zh"].strip():
            texts.add(obj["zh"].strip())
        for v in obj.values():
            walk_json(v)
    elif isinstance(obj, list):
        for v in obj:
            walk_json(v)


walk_json(py)
with open("src/data/phrases.json", "r", encoding="utf-8") as f:
    walk_json(json.load(f))

for root, _, files in os.walk("src"):
    for fn in files:
        if fn.endswith(".astro"):
            txt = open(os.path.join(root, fn), encoding="utf-8").read()
            for m in re.findall(r'(?:zh|say)="([^"]+)"', txt):
                if any("\u4e00" <= ch <= "\u9fff" for ch in m):
                    texts.add(m)

os.makedirs("public/audio/zh", exist_ok=True)
if os.path.exists("public/audio/zh/test_gtts.mp3"):
    os.remove("public/audio/zh/test_gtts.mp3")
print("Total unique audio texts:", len(texts))


def key_for(s: str) -> str:
    return "-".join(f"{ord(c):x}" for c in s)


def one(t: str):
    out = f"public/audio/zh/{key_for(t)}.mp3"
    if os.path.exists(out) and os.path.getsize(out) > 0:
        return
    for attempt in range(3):
        try:
            gTTS(t, lang="zh-CN").save(out)
            return
        except Exception:
            if attempt == 2:
                raise
            time.sleep(1.5 * (attempt + 1))


with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
    list(ex.map(one, sorted(texts)))

print("Done generating MP3s! Count:", len(os.listdir("public/audio/zh")))
