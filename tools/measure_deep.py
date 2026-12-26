import json
import re
import sys
import time
import urllib.parse
import urllib.request
from collections import Counter
from html.parser import HTMLParser

sys.stdout.reconfigure(encoding="utf-8")

USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/131.0.0.0 Safari/537.36"
)


class DeepExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_title = False
        self.in_style = False
        self.skip_text = False
        self.title = ""
        self.text_chunks = []
        self.inline_css = []
        self.linked_css = []
        self.scripts = []
        self.counts = Counter()

    def handle_starttag(self, tag, attrs):
        tag_l = tag.lower()
        attr_map = dict(attrs)
        if tag_l in ("canvas", "svg", "video", "iframe", "img"):
            self.counts[tag_l] += 1

        if tag_l == "title":
            self.in_title = True
        elif tag_l == "style":
            self.in_style = True
        elif tag_l in ("script", "noscript", "svg"):
            self.skip_text = True
            if tag_l == "script" and attr_map.get("src"):
                self.scripts.append(attr_map["src"])
        elif tag_l == "link":
            rel = (attr_map.get("rel") or "").lower()
            href = attr_map.get("href") or ""
            if "stylesheet" in rel and href:
                self.linked_css.append(href)

        style_attr = attr_map.get("style")
        if style_attr:
            self.inline_css.append(style_attr)

    def handle_endtag(self, tag):
        tag_l = tag.lower()
        if tag_l == "title":
            self.in_title = False
        elif tag_l == "style":
            self.in_style = False
        elif tag_l in ("script", "noscript", "svg"):
            self.skip_text = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        elif self.in_style:
            self.inline_css.append(data)
        elif not self.skip_text:
            s = data.strip()
            if s:
                self.text_chunks.append(s)


def fetch_text(url, timeout=8):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    t0 = time.perf_counter()
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read(1_800_000)
        elapsed_ms = round((time.perf_counter() - t0) * 1000)
        charset = resp.headers.get_content_charset() or "utf-8"
        return resp.status, elapsed_ms, len(raw), raw.decode(charset, errors="replace")


def analyze_css(css_text):
    radii = re.findall(
        r"border-(?:top-left-|top-right-|bottom-left-|bottom-right-)?radius\s*:\s*([^;}{]+)",
        css_text,
        flags=re.IGNORECASE,
    )
    radius_freq = Counter(" ".join(r.strip().split()) for r in radii if r.strip()).most_common(12)

    font_sizes = re.findall(r"font-size\s*:\s*([^;}{]+)", css_text, flags=re.IGNORECASE)
    unique_fs = list(dict.fromkeys(" ".join(f.strip().split()) for f in font_sizes))[:15]

    hex_c = re.findall(r"#[0-9a-fA-F]{3,8}\b", css_text)
    rgb_c = re.findall(r"rgba?\([^)]+\)", css_text, flags=re.IGNORECASE)
    hsl_c = re.findall(r"hsla?\([^)]+\)", css_text, flags=re.IGNORECASE)
    colors = [c for c, _ in Counter(x.lower() for x in (hex_c + rgb_c + hsl_c)).most_common(12)]

    fonts = []
    seen_f = set()
    for m in re.findall(r"font-family\s*:\s*([^;}{]+)", css_text, flags=re.IGNORECASE):
        f_clean = " ".join(m.strip().split())
        if f_clean and f_clean not in seen_f:
            seen_f.add(f_clean)
            fonts.append(f_clean)

    craft = {
        "keyframes_count": len(re.findall(r"@keyframes\b", css_text, flags=re.IGNORECASE)),
        "css_vars_count": len(re.findall(r"--[a-zA-Z0-9_-]+\s*:", css_text)),
        "backdrop_filter_count": len(re.findall(r"backdrop-filter\s*:", css_text, flags=re.IGNORECASE)),
        "mix_blend_mode_count": len(re.findall(r"mix-blend-mode\s*:", css_text, flags=re.IGNORECASE)),
        "clip_path_count": len(re.findall(r"clip-path\s*:", css_text, flags=re.IGNORECASE)),
        "transform_3d_count": len(
            re.findall(r"(?:translate3d|rotate3d|perspective|preserve-3d)", css_text, flags=re.IGNORECASE)
        ),
    }
    return radius_freq, unique_fs, colors, fonts[:10], craft


def detect_tech(html_text, scripts):
    combined = (html_text + "\n" + "\n".join(scripts)).lower()
    keys = [
        "gsap", "lenis", "locomotive", "three", "webgl", "glsl", "shader",
        "rive", "spline", "lottie", "framer", "tailwind", "next", "astro", "webflow",
    ]
    return [k for k in keys if k in combined]


def measure_url(url):
    if not url.startswith(("http://", "https://")):
        url = "https://" + url
    try:
        status, load_ms, html_bytes, html = fetch_text(url, timeout=8)
    except Exception as exc:
        return {"url": url, "error": str(exc)}

    parser = DeepExtractor()
    try:
        parser.feed(html)
    except Exception:
        pass

    words = re.findall(r"\b\w+\b", " ".join(parser.text_chunks))
    wc = len(words)

    css_parts = list(parser.inline_css)
    css_bytes = sum(len(c.encode("utf-8", errors="ignore")) for c in css_parts)
    for href in parser.linked_css[:5]:
        abs_css = urllib.parse.urljoin(url, href)
        try:
            _, _, b_len, css_body = fetch_text(abs_css, timeout=5)
            css_parts.append(css_body)
            css_bytes += b_len
        except Exception:
            pass

    radius_freq, font_sizes, colors, fonts, craft = analyze_css("\n".join(css_parts))

    return {
        "url": url,
        "status": status,
        "load_ms": load_ms,
        "html_kb": round(html_bytes / 1024, 1),
        "css_kb": round(css_bytes / 1024, 1),
        "title": " ".join(parser.title.split())[:100],
        "word_count": wc,
        "read_time_sec": round(wc / 200 * 60),
        "scan_time_sec": round(wc / 500 * 60),
        "elements": {
            "canvas": parser.counts["canvas"],
            "svg": parser.counts["svg"],
            "video": parser.counts["video"],
            "iframe": parser.counts["iframe"],
            "img": parser.counts["img"],
        },
        "craft_signals": craft,
        "border_radius_freq": radius_freq,
        "font_sizes": font_sizes,
        "colors": colors,
        "fonts": fonts,
        "tech_signals": detect_tech(html, parser.scripts),
    }


def main():
    if len(sys.argv) < 2:
        print(json.dumps({"error": "Usage: measure_deep.py <url1> [url2 ...]"}))
        sys.exit(1)
    print(json.dumps([measure_url(u) for u in sys.argv[1:]], ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
