# Revenue Leak Snapshot

Open-source revenue leak calculator for local service businesses.

It estimates how much revenue may be leaking from:

- missed calls
- slow callbacks
- quote follow-up gaps
- unclear intake ownership

Built by [Westside Union](https://github.com/WestsideUnion), the team behind Pivo.

## Quick start

```bash
npm install
npm run snapshot
```

Or run directly:

```bash
node src/cli.js examples/plumbing-demo.json
```

## Example input

```json
{
  "businessName": "Demo Plumbing Co.",
  "monthlyCalls": 500,
  "missedCallRate": 0.12,
  "averageJobValue": 425,
  "bookingRate": 0.35,
  "quoteCount": 40,
  "quoteCloseRate": 0.25
}
```

## Why this matters

More leads do not fix a weak response system. Many local service businesses lose jobs after the phone rings because calls are missed, quotes are not followed up, or dispatch handoffs are unclear.

This tool gives a simple first snapshot.

## Disclaimer

This is an estimate, not financial advice. Use real business data where possible.
