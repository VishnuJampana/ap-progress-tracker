#!/usr/bin/env python3
"""Collect headlines about the Andhra Pradesh government into data/news.json.
Runs every 12 hours on GitHub Actions. Keeps only headline, outlet, date and link."""
import json, re, sys, html, urllib.request, urllib.parse
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "data" / "news.json"
KEEP_DAYS, KEEP_ITEMS = 90, 600
HINDU = "https://www.thehindu.com/"
HANS = "https://www.thehansindia.com/"
# (outlet, url, already about Andhra Pradesh). Other feeds are kept only if a headline names the state.
FEEDS = [
    ("The Hindu", HINDU + "news/national/andhra-pradesh/feeder/default.rss", True),
    ("The Hindu", HINDU + "news/cities/Vijayawada/feeder/default.rss", True),
    ("The Hindu", HINDU + "news/cities/Visakhapatnam/feeder/default.rss", True),
    ("The Hindu", HINDU + "sport/feeder/default.rss", False),
    ("The Hindu", HINDU + "business/feeder/default.rss", False),
    ("The Hindu", HINDU + "sci-tech/science/feeder/default.rss", False),
    ("The Hans India", HANS + "andhra-pradesh/feed", False),
    ("The Hans India", HANS + "sports/feed", False),
    ("The Indian Express", "https://indianexpress.com/section/india/andhra-pradesh/feed/", False),
]
GDELT = "https://api.gdeltproject.org/api/v2/doc/doc?" + urllib.parse.urlencode({
    "query": '"Andhra Pradesh" (government OR Naidu OR Lokesh OR policy OR investment OR tourism) sourcelang:english',
    "mode": "artlist", "format": "json", "maxrecords": "200", "sort": "datedesc", "timespan": "3d"})
OUTLETS = {"newindianexpress.com": "The New Indian Express", "deccanchronicle.com": "Deccan Chronicle",
    "thehansindia.com": "The Hans India", "timesofindia.indiatimes.com": "The Times of India",
    "indianexpress.com": "The Indian Express", "business-standard.com": "Business Standard",
    "thehindubusinessline.com": "BusinessLine", "economictimes.indiatimes.com": "The Economic Times",
    "newsonair.gov.in": "Akashvani News", "thehindu.com": "The Hindu"}

# first match wins
CATS = [
    ("space", r"\bisro\b|sriharikota|satellite|rocket|cubesat|\bpslv|\bgslv|aerospace|defence|\bdrdo\b|missile|\bdrones?\b|space (sector|city|tech|policy|park)"),
    ("sports", r"\bsports?|cricket|badminton|kabaddi|athlet|championship|tournament|olympi|\bmedals?\b|\bchess\b|hockey|football|volleyball|stadium|wrestl|weightlift|boxing"),
    ("tech", r"\bai\b|artificial intelligence|quantum|\bit (sector|park|companies|company|hub|minister|firms?)\b|software|data cent|digital|cyber|semiconductor|electronics|start-?up|\bgcc\b|tech park"),
    ("agri", r"farm|agri|\bcrops?\b|horticult|paddy|mango|tobacco|\baqua|\bfish|shrimp|dairy|livestock|rythu"),
    ("health", r"health|hospital|medical|doctor|disease|ayush|aiims|school|student|educat|universit|college|\bneet\b|teacher|\bexams?\b"),
    ("tourism", r"touris|temple|heritage|beach|resort|festival|araku|tirumala|srisailam|gandikota|museum|cultur"),
    ("industry", r"industr|manufactur|steel|chemical|pharma|factory|\bplant\b|refinery|cement|textile|msme|automobile|\bev\b|battery"),
    ("infra", r"project|\bport\b|airport|highway|\brail|metro\b|polavaram|amaravati|irrigation|bridge|corridor|housing|\broads?\b|\bpower\b|energy|solar|electricity|\bdam\b|reservoir|apsrtc"),
    ("business", r"invest|\bmou\b|company|business|export|\btrade\b|summit|\bjobs?\b|econom|\bgst\b|\bbank|revenue|market"),
    ("government", r"government|govt|cabinet|chief minister|\bcm\b|naidu|lokesh|pawan|minister|assembly|policy|scheme|g\.?o\.|bill\b|act\b|rules|collector|budget|welfare|pension"),
]
CRIME = r"murder|\bkill|arrest|suicide|rape|assault|theft|stabb|\bdies\b|\bdead\b|death|accident|drown|missing|abus|smuggl|ganja|booked|\braid|crime|fatalit|police|\bcid\b|\bfir\b|books? case|accused|custody|delivers baby"
PLACES = r"andhra|a\.p\.|\bap\b|naidu|lokesh|amaravati|vijayawada|visakhapatnam|vizag|tirupati|polavaram|guntur|kurnool|nellore|kakinada|rajahmundry|kadapa|anantapur"

def clean(t):
    return re.sub(r"\s+", " ", html.unescape(t or "")).strip()

def category(title):
    t = title.lower()
    if re.search(CRIME, t):
        return None
    for name, rx in CATS:
        if re.search(rx, t):
            return name
    return None

def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (ap-progress-tracker headline reader)"})
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read(3_000_000)

def parse_rss(source, raw):
    out = []
    for it in ET.fromstring(raw).iter("item"):
        try:
            when = parsedate_to_datetime(clean(it.findtext("pubDate"))).astimezone(timezone.utc)
        except (TypeError, ValueError):
            continue
        out.append((source, clean(it.findtext("title")), clean(it.findtext("link")), when))
    return out

def parse_gdelt(raw):
    out = []
    for a in json.loads(raw).get("articles", []):
        host = urllib.parse.urlparse(a.get("url", "")).netloc.lower().removeprefix("www.")
        title = clean(a.get("title"))
        if host not in OUTLETS or not re.search(PLACES, title.lower()):
            continue
        try:
            when = datetime.strptime(a["seendate"], "%Y%m%dT%H%M%SZ").replace(tzinfo=timezone.utc)
        except (KeyError, ValueError):
            continue
        title = re.sub(r" ([,.:;?!'’%])", r"\1", title)
        out.append((OUTLETS[host], title, a["url"], when))
    return out

def merge(found, old, now):
    items = []
    for it in old:  # re-check saved headlines so a tighter filter also cleans old ones
        cat = category(it["title"])
        if cat:
            items.append({**it, "cat": cat})
    for source, title, url, when in found:
        cat = category(title)
        if cat and title and url.startswith(("https://", "http://")):
            items.append({"title": title, "url": url, "source": source, "cat": cat,
                          "date": min(when, now).strftime("%Y-%m-%dT%H:%M:%SZ")})
    cutoff = (now - timedelta(days=KEEP_DAYS)).strftime("%Y-%m-%dT%H:%M:%SZ")
    seen, kept = set(), []
    for it in sorted(items, key=lambda x: x["date"], reverse=True):
        keys = {it["url"].split("?")[0], re.sub(r"\W+", "", it["title"].lower())[:70]}
        if it["date"] < cutoff or keys & seen:
            continue
        seen |= keys
        kept.append(it)
    return kept[:KEEP_ITEMS]

def main():
    now = datetime.now(timezone.utc)
    found, ok = [], 0
    jobs = [(u, lambda raw, s=s, ap=ap: [r for r in parse_rss(s, raw) if ap or re.search(PLACES, r[1].lower())])
            for s, u, ap in FEEDS] + [(GDELT, parse_gdelt)]
    for url, parse in jobs:
        try:
            got = parse(get(url))
            print(f"{len(got):4d} from {url[:90]}")
            found += got
            ok += bool(got)
        except Exception as e:  # one bad feed must not stop the others
            print(f"FAILED {url[:90]}: {type(e).__name__}: {e}")
    if not ok:
        sys.exit("No feed could be read; keeping the old news file.")
    try:
        old = json.loads(OUT.read_text(encoding="utf-8"))["items"]
    except (OSError, ValueError, KeyError):
        old = []
    items = merge(found, old, now)
    OUT.write_text(json.dumps({"updated": now.strftime("%Y-%m-%dT%H:%M:%SZ"), "items": items},
                              ensure_ascii=False, indent=1), encoding="utf-8")
    print(len(items), "headlines saved")

if __name__ == "__main__":
    main()
