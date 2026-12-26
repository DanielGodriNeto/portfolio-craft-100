import json
import re
import sys
import urllib.parse
import urllib.request
from collections import Counter

sys.stdout.reconfigure(encoding="utf-8")

USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)


def fetch(url, timeout=8):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read(2_000_000).decode("utf-8", errors="replace")


def extract_dna(url):
    html = fetch(url)
    css_urls = re.findall(r'<link[^>]+rel=["\']stylesheet["\'][^>]+href=["\']([^"\']+)["\']', html, re.I)
    inline_styles = re.findall(r"<style[^>]*>(.*?)</style>", html, re.I | re.S)
    css_all = list(inline_styles)
    for href in css_urls[:6]:
        try:
            css_all.append(fetch(urllib.parse.urljoin(url, href), timeout=6))
        except Exception:
            pass
    blob = "\n".join(css_all)

    beziers = Counter(re.findall(r"cubic-bezier\([^)]+\)", blob, re.I)).most_common(12)
    durations = Counter(re.findall(r"(?:transition|animation)[^;{}]*?\b(\d+(?:\.\d+)?m?s)\b", blob, re.I)).most_common(12)
    keyframes = sorted(set(re.findall(r"@keyframes\s+([a-zA-Z0-9_-]+)", blob, re.I)))
    backdrops = Counter(re.findall(r"backdrop-filter\s*:\s*([^;{}]+)", blob, re.I)).most_common(8)
    clips = Counter(re.findall(r"clip-path\s*:\s*([^;{}]+)", blob, re.I)).most_common(8)
    blends = Counter(re.findall(r"mix-blend-mode\s*:\s*([^;{}]+)", blob, re.I)).most_common(8)
    clamps = Counter(re.findall(r"clamp\([^)]+\)", blob, re.I)).most_common(10)

    return {
        "url": url,
        "css_files_fetched": len(css_urls),
        "cubic_beziers": beziers,
        "durations": durations,
        "keyframes": keyframes[:30],
        "backdrop_filters": backdrops,
        "clip_paths": clips,
        "mix_blend_modes": blends,
        "clamps": clamps,
    }


def main():
    urls = sys.argv[1:] or ["https://mthomaz.com/", "https://lusion.co/"]
    print(json.dumps([extract_dna(u) for u in urls], ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
