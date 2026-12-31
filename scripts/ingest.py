"""Daily ingest for Ghana Receipts.

Pulls public pages, stores a dated snapshot, and writes draft stubs.
A draft is not a finished post. Every number still needs a human check
before it goes out under Samuel's name.
"""

from __future__ import annotations

import argparse
import json
import re
import ssl
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "data" / "feed.json"
HISTORY = ROOT / "public" / "data" / "history"
UA = "GhanaReceipts/1.0 (daily public ingest)"
CTX = ssl.create_default_context()

CIVIC = re.compile(
    r"expressway|economy|getfund|mw\b|fuel|nss|inflation|cemetery|minister|"
    r"budget|cedi|bog|gss|npa|ecg|dumsor|ghana card|momo|tax|imf|cocoa|"
    r"parliament|mahama|bawumia|audit|road|hospital|school|water|ecobank|"
    r"visa|payment|klutse|zanetor|police|holiday|tariff|electricity|"
    r"stipend|allowance|fund|nss|cedi|dollar",
    re.I,
)


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=25, context=CTX) as response:
        return response.read().decode("utf-8", "replace")


def textify(html: str) -> str:
    html = re.sub(r"(?is)<script.*?>.*?</script>", " ", html)
    html = re.sub(r"(?is)<style.*?>.*?</style>", " ", html)
    html = re.sub(r"(?s)<[^>]+>", " ", html)
    return unescape(re.sub(r"\s+", " ", html))


def parse_gss(html: str) -> dict:
    text = textify(html)
    inflation = re.search(r"Inflation\(YoY\).*?(\d+\.\d+)%\s+([A-Za-z]+ 20\d\d)", text)
    gdp_q = re.search(r"Quarterly\s+(\d+\.\d+)%\s+(20\d\d Q\d)", text)
    gdp_y = re.search(r"Annual\s+(\d+\.\d+)%\s+Year (20\d\d)", text)
    return {
        "ok": bool(inflation or gdp_q),
        "inflation": inflation.group(1) + "%" if inflation else None,
        "inflationPeriod": inflation.group(2) if inflation else None,
        "gdpQuarterly": gdp_q.group(1) + "%" if gdp_q else None,
        "gdpQuarter": gdp_q.group(2) if gdp_q else None,
        "gdpAnnual": gdp_y.group(1) + "%" if gdp_y else None,
        "gdpYear": gdp_y.group(2) if gdp_y else None,
        "source": "https://statsghana.gov.gh/",
    }


def parse_npa(html: str) -> dict:
    text = textify(html)
    window = re.search(
        r"Effective\s+([^–-]+?)\s*[–-]\s*([^P]+?)(?:Diesel|Price|$)",
        text,
    )
    diesel = re.search(r"Diesel\s+GH[₵¢]\s*(\d+\.\d+)", text)
    lpg = re.search(r"LPG\s+GH[₵¢]\s*(\d+\.\d+)", text)
    petrol = re.search(r"Super 91\s+GH[₵¢]\s*(\d+\.\d+)", text)
    return {
        "ok": bool(petrol and diesel),
        "window": " ".join(window.groups()).strip() if window else None,
        "petrol": petrol.group(1) if petrol else None,
        "diesel": diesel.group(1) if diesel else None,
        "lpg": lpg.group(1) if lpg else None,
        "source": "https://npa.gov.gh/",
    }


def parse_dubawa(html: str) -> list[dict]:
    titles = re.findall(r"<h2[^>]*>\s*<a[^>]*href=\"([^\"]+)\"[^>]*>(.*?)</a>", html, re.I | re.S)
    if not titles:
        titles = re.findall(r"<h2[^>]*>(.*?)</h2>", html, re.I | re.S)
        items = []
        for title in titles:
            clean = textify(title)
            if len(clean) > 24:
                items.append({"title": clean, "url": "https://ghana.dubawa.org/"})
        return items[:12]
    items = []
    seen = set()
    skip = re.compile(r"call for applications|newsletter", re.I)
    for href, title in titles:
        clean = textify(title)
        if len(clean) < 24 or skip.search(clean):
            continue
        url = href if href.startswith("http") else "https://ghana.dubawa.org" + href
        if url in seen:
            continue
        seen.add(url)
        items.append({"title": clean, "url": url})
    return items[:12]


def parse_trends(html: str) -> list[dict]:
    links = re.findall(
        r'class=trend-link>([^<]+)</a>',
        html,
    )
    items = []
    seen = set()
    for topic in links:
        topic = unescape(topic).strip()
        key = topic.lower()
        if not topic or key in seen:
            continue
        seen.add(key)
        items.append(
            {
                "rank": len(items) + 1,
                "topic": topic,
                "civic": bool(CIVIC.search(topic)),
            }
        )
        if len(items) >= 25:
            break
    return items


def parse_news(xml_text: str) -> list[dict]:
    root = ET.fromstring(xml_text)
    items = []
    for item in root.findall("./channel/item")[:12]:
        title = (item.findtext("title") or "").strip()
        link = (item.findtext("link") or "").strip()
        published = (item.findtext("pubDate") or "").strip()
        if title:
            items.append({"title": title, "url": link, "published": published})
    return items


def draft_for(topic: str, why: str, source: str, url: str) -> dict:
    caption = (
        f"{topic} is in the Ghana conversation today.\n\n"
        f"Why it is on the desk: {why}\n\n"
        "What I can confirm so far:\n"
        "This draft is waiting for a primary source, a date, and a unit.\n\n"
        "What is still unknown:\n"
        "The exact claim, the speaker, and the official figure.\n\n"
        f"Starting source: {source}\n{url}\n\n"
        "If you have the original post or the official notice, send it. "
        "I will not publish a number without a receipt.\n\n"
        "#Ghana #PublicNumbers"
    )
    return {
        "day": datetime.now().strftime("%d %b %Y"),
        "pillar": "Radar",
        "title": topic,
        "caption": caption,
        "firstComment": f"Source to verify: {url}",
        "facts": [
            f"{topic} is trending or newly published",
            "Primary source, date, and unit still needed",
            "No number goes out without a receipt",
        ],
        "source": source,
        "status": "needs-check",
    }


def safe(label: str, fn):
    try:
        return {"ok": True, "label": label, "data": fn()}
    except Exception as exc:  # noqa: BLE001
        return {"ok": False, "label": label, "error": str(exc), "data": None}


def civic_news(items: list[dict]) -> list[dict]:
    picked = [item for item in items if CIVIC.search(item.get("title") or "")]
    return picked[:4]


def load_existing() -> dict:
    if OUT.exists():
        try:
            return json.loads(OUT.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            return {}
    return {}


def main() -> None:
    parser = argparse.ArgumentParser(description="Ingest Ghana public sources")
    parser.add_argument("--topic", help="On-demand trending claim or topic")
    parser.add_argument("--url", default="", help="Starting URL for the on-demand topic")
    parser.add_argument(
        "--why",
        default="Added from the desk because the issue is trending now.",
        help="Why this topic is on the desk",
    )
    args = parser.parse_args()

    now = datetime.now(timezone.utc)
    gss = safe("GSS", lambda: parse_gss(fetch("https://statsghana.gov.gh/")))
    npa = safe("NPA", lambda: parse_npa(fetch("https://npa.gov.gh/")))
    dubawa = safe("Dubawa Ghana", lambda: parse_dubawa(fetch("https://ghana.dubawa.org/")))
    trends = safe("Ghana X trends", lambda: parse_trends(fetch("https://trends24.in/ghana/")))
    news = safe(
        "Google News Ghana",
        lambda: parse_news(
            fetch("https://news.google.com/rss/search?q=Ghana&hl=en-GH&gl=GH&ceid=GH:en")
        ),
    )

    drafts = []
    if args.topic:
        drafts.append(
            draft_for(
                args.topic,
                args.why,
                "Desk ingest",
                args.url or "https://trends24.in/ghana/",
            )
        )
        drafts[-1]["pillar"] = "Trending"
        drafts[-1]["status"] = "needs-check"
    for item in (trends.get("data") or []):
        if item.get("civic"):
            drafts.append(
                draft_for(
                    item["topic"],
                    f"Ranked {item['rank']} on the Ghana X board.",
                    "trends24 Ghana",
                    "https://trends24.in/ghana/",
                )
            )
    for item in (dubawa.get("data") or [])[:5]:
        drafts.append(
            draft_for(
                item["title"],
                "Dubawa published a new check or explainer.",
                "Dubawa Ghana",
                item["url"],
            )
        )
    for item in civic_news(news.get("data") or []):
        drafts.append(
            draft_for(
                item["title"],
                "This headline is in the Ghana news feed today.",
                "Google News Ghana",
                item["url"],
            )
        )

    previous = load_existing()
    if args.topic:
        for old in previous.get("drafts") or []:
            if old.get("pillar") == "Trending" and old.get("title") != args.topic:
                drafts.append(old)

    seen_titles = set()
    unique = []
    for draft in drafts:
        key = (draft.get("title") or "").strip().lower()
        if not key or key in seen_titles:
            continue
        seen_titles.add(key)
        unique.append(draft)

    feed = {
        "ingestedAt": now.isoformat(),
        "ingestedAtLabel": now.strftime("%d %B %Y, %H:%M UTC"),
        "sources": {
            "gss": gss,
            "npa": npa,
            "dubawa": dubawa,
            "trends": trends,
            "news": news,
        },
        "drafts": unique[:16],
        "note": "Daily snapshot plus on-demand trending drafts. Drafts wait for a human check before Facebook.",
    }

    OUT.parent.mkdir(parents=True, exist_ok=True)
    HISTORY.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(feed, indent=2), encoding="utf-8")
    stamp = now.strftime("%Y-%m-%d")
    (HISTORY / f"{stamp}.json").write_text(json.dumps(feed, indent=2), encoding="utf-8")
    print(json.dumps({"wrote": str(OUT), "drafts": len(feed["drafts"]), "at": feed["ingestedAtLabel"]}, indent=2))


if __name__ == "__main__":
    main()
