import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from html import unescape

sys.stdout.reconfigure(encoding="utf-8")

USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)


def fetch_html(video_id):
    url = f"https://www.youtube.com/watch?v={video_id}"
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept-Language": "en-US,en;q=0.9"})
    with urllib.request.urlopen(req, timeout=10) as resp:
        return resp.read().decode("utf-8", errors="replace")


def extract_caption_tracks(html):
    m = re.search(r'"captionTracks"\s*:\s*(\[.*?\])', html)
    if not m:
        return []
    try:
        return json.loads(m.group(1))
    except Exception:
        return []


def fetch_transcript_xml(base_url):
    req = urllib.request.Request(base_url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=10) as resp:
        return resp.read().decode("utf-8", errors="replace")


def parse_xml_captions(xml_text):
    root = ET.fromstring(xml_text)
    lines = []
    for node in root.findall(".//text"):
        start = float(node.attrib.get("start", "0"))
        mins = int(start // 60)
        secs = int(start % 60)
        txt = unescape("".join(node.itertext())).replace("\n", " ").strip()
        if txt:
            lines.append(f"[{mins:02d}:{secs:02d}] {txt}")
    return lines


def main():
    if len(sys.argv) < 3:
        print("Usage: fetch_yt_transcript.py <video_id> <out_txt>")
        sys.exit(1)
    vid = sys.argv[1]
    out_path = sys.argv[2]
    html = fetch_html(vid)
    tracks = extract_caption_tracks(html)
    if not tracks:
        print(f"NO_CAPTIONS_FOUND for {vid}")
        sys.exit(2)
    chosen = next((t for t in tracks if t.get("languageCode", "").startswith(("en", "pt"))), tracks[0])
    xml_text = fetch_transcript_xml(chosen["baseUrl"])
    lines = parse_xml_captions(xml_text)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(f"# Transcript: https://www.youtube.com/watch?v={vid} (lang={chosen.get('languageCode')})\n\n")
        f.write("\n".join(lines))
    print(f"OK {vid}: {len(lines)} lines -> {out_path}")


if __name__ == "__main__":
    main()
