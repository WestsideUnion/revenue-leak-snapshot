# Revenue Leak Snapshot

A Westside Union open-source tool for estimating how much revenue a local service business may be losing from missed calls, slow callbacks, and quote follow-up gaps.

This is not another generic AI prompt. It is a small operational diagnostic built around a simple belief:

> More leads do not fix a weak response system.

## What it produces

- revenue leak estimate
- risk score
- missed-call / quote / speed-to-lead breakdown
- prioritized recovery actions
- 30-day pilot plan
- JSON, Markdown, or branded HTML report

## Quick start

```bash
npm install
npm test
node src/cli.js examples/plumbing-demo.json --format md
node src/cli.js examples/plumbing-demo.json --format html --out report.html
```

## Example input

```json
{
  "businessName": "Demo Plumbing Co.",
  "segment": "plumbing",
  "monthlyCalls": 500,
  "missedCallRate": 0.12,
  "averageJobValue": 425,
  "bookingRate": 0.35,
  "quoteCount": 40,
  "quoteCloseRate": 0.25,
  "averageCallbackDelayHours": 6
}
```

## Why Westside Union built this

Local service operators often buy more ads while the response system quietly drops jobs. This tool gives agencies, consultants, and operators a quick way to frame the problem before adding more software.

It pairs naturally with deeper intake, dispatch, and follow-up systems like Pivo — but it stays open and useful on its own.

## Disclaimer

This is a directional estimate, not financial advice. Use real business data where possible.
