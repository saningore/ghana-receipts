# Ghana Receipts

Public notebook for Samuel Amidini Aningore. Ghana tech, money, and public numbers, with a source on every figure.

## Daily ingest

```bash
python scripts/ingest.py
```

This pulls GSS, NPA, Dubawa Ghana, Ghana X trends, and Google News Ghana. It writes `public/data/feed.json` and a dated snapshot under `public/data/history/`.

When a trending issue appears:

```bash
python scripts/ingest.py --topic "Kumasi Expressway cost" --url "https://example.com/source"
```

On the live site, open Desk and use **Trending issue, right now**. That creates a draft in the browser immediately.

GitHub Actions also runs the ingest every day at 06:00 UTC, then rebuilds GitHub Pages.

## Local site

```bash
npm install
npm run ingest
npm run dev
```

## Publish

Drafts wait for a human check. Facebook posts stay manual: Meta cannot publish to a personal profile from this app.

Every public number needs a source, a date, and a unit. Family posts stay Friends-only.
