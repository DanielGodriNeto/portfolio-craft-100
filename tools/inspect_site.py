import json
import re
import sys
import urllib.error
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


class PageExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_title = False
        self.in_style = False
        self.skip_text = False
        self.title = ""
        self.meta_description = ""
        self.text_chunks = []
        self.inline_css = []
        self.linked_css = []
        self.scripts = []

    def handle_starttag(self, tag, attrs):
        tag_l = tag.lower()
        attr_map = dict(attrs)
        if tag_l == "title":
            self.in_title = True
        elif tag_l == "style":
            self.in_style = True
        elif tag_l in ("script", "noscript", "svg"):
            self.skip_text = True
            if tag_l == "script" and attr_map.get("src"):
                self.scripts.append(attr_map["src"])
        elif tag_l == "meta":
            name = (attr_map.get("name") or attr_map.get("property") or "").lower()
            if name in ("description", "og:description") and not self.meta_description:
                self.meta_description = (attr_map.get("content") or "").strip()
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
            stripped = data.strip()
            if stripped:
                self.text_chunks.append(stripped)


def fetch_text(url, timeout=7):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read(1_500_000)
        charset = resp.headers.get_content_charset() or "utf-8"
        return resp.status, raw.decode(charset, errors="replace")


def extract_css_metrics(css_text):
    radii = re.findall(
        r"border-(?:top-left-|top-right-|bottom-left-|bottom-right-)?radius\s*:\s*([^;}{]+)",
        css_text,
        flags=re.IGNORECASE,
    )
    unique_radii = []
    seen_r = set()
    for r in radii:
        val = " ".join(r.strip().split())
        if val and val not in seen_r:
            seen_r.add(val)
            unique_radii.append(val)

    hex_colors = re.findall(r"#[0-9a-fA-F]{3,8}\b", css_text)
    rgb_colors = re.findall(r"rgba?\([^)]+\)", css_text, flags=re.IGNORECASE)
    hsl_colors = re.findall(r"hsla?\([^)]+\)", css_text, flags=re.IGNORECASE)
    color_counts = Counter(c.lower() for c in (hex_colors + rgb_colors + hsl_colors))
    top_colors = [c for c, _ in color_counts.most_common(12)]

    fonts = []
    seen_f = set()
    for m in re.findall(r"font-family\s*:\s*([^;}{]+)", css_text, flags=re.IGNORECASE):
        f_clean = " ".join(m.strip().split())
        if f_clean and f_clean not in seen_f:
            seen_f.add(f_clean)
            fonts.append(f_clean)

    return unique_radii[:20], top_colors, fonts[:10]


def detect_tech_signals(html_text, scripts):
    combined = (html_text + "\n" + "\n".join(scripts)).lower()
    signals = [
        "gsap",
        "lenis",
        "locomotive",
        "three",
        "webgl",
        "framer",
        "canvas",
        "svg",
        "video",
        "tailwind",
        "next",
        "astro",
        "webflow",
    ]
    return [s for s in signals if s in combined]


def inspect_url(url):
    if not url.startswith(("http://", "https://")):
        url = "https://" + url
    try:
        status, html = fetch_text(url, timeout=7)
    except Exception as exc:
        return {"url": url, "error": str(exc)}

    parser = PageExtractor()
    try:
        parser.feed(html)
    except Exception:
        pass

    visible_text = " ".join(parser.text_chunks)
    words = re.findall(r"\b\w+\b", visible_text)
    word_count = len(words)

    css_parts = list(parser.inline_css)
    for href in parser.linked_css[:4]:
        abs_css = urllib.parse.urljoin(url, href)
        try:
            _, css_body = fetch_text(abs_css, timeout=5)
            css_parts.append(css_body)
        except Exception:
            pass

    radii, colors, fonts = extract_css_metrics("\n".join(css_parts))
    tech_signals = detect_tech_signals(html, parser.scripts)

    return {
        "url": url,
        "status": status,
        "title": " ".join(parser.title.split())[:120],
        "meta_description": parser.meta_description[:200],
        "word_count": word_count,
        "read_time_sec": round(word_count / 200 * 60),
        "scan_time_sec": round(word_count / 500 * 60),
        "border_radius_values": radii,
        "colors": colors,
        "fonts": fonts,
        "tech_signals": tech_signals,
    }


def main():
    if len(sys.argv) < 2:
        print(json.dumps({"error": "Usage: inspect_site.py <url1> [url2 ...]"}))
        sys.exit(1)
    results = [inspect_url(u) for u in sys.argv[1:]]
    print(json.dumps(results, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
