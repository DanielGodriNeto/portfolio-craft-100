import os
import re
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
SITES = {
    "lusion": "https://lusion.co/",
    "mthomaz": "https://mthomaz.com/",
    "exoape": "https://www.exoape.com/",
    "obys": "https://obys.agency/",
    "basement": "https://basement.studio/",
}

out_root = r"C:\Users\Mancato\Documents\Github\portfolio-craft-100\sources-study"
os.makedirs(out_root, exist_ok=True)

for name, url in SITES.items():
    sdir = os.path.join(out_root, name)
    os.makedirs(sdir, exist_ok=True)
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=10) as r:
            html = r.read(2_000_000).decode("utf-8", errors="replace")
        with open(os.path.join(sdir, "index.html"), "w", encoding="utf-8") as f:
            f.write(html)
        css_links = re.findall(r'<link[^>]+rel=["\']stylesheet["\'][^>]+href=["\']([^"\']+)["\']', html, re.I)
        for i, href in enumerate(css_links[:4]):
            try:
                c_url = urllib.parse.urljoin(url, href)
                with urllib.request.urlopen(urllib.request.Request(c_url, headers={"User-Agent": UA}), timeout=8) as cr:
                    css = cr.read(1_500_000).decode("utf-8", errors="replace")
                with open(os.path.join(sdir, f"style-{i}.css"), "w", encoding="utf-8") as cf:
                    cf.write(css)
            except Exception:
                pass
        print(f"OK {name}: HTML={len(html)//1024}KB CSS={len(css_links)}")
    except Exception as e:
        print(f"ERR {name}: {e}")
