import { formatMoney } from './calculate.js'

export function toMarkdown(snapshot) {
  const r = snapshot.results
  const a = snapshot.assumptions
  return `# ${snapshot.brand}\n\n` +
    `## ${snapshot.businessName}\n\n` +
    `**Risk level:** ${snapshot.risk.level.toUpperCase()} (${snapshot.risk.score}/100)\n\n` +
    `### Estimated leakage\n\n` +
    `- Monthly leak: **${formatMoney(r.monthlyLeak)}**\n` +
    `- Annualized leak: **${formatMoney(r.annualizedLeak)}**\n` +
    `- Conservative monthly recovery target: **${formatMoney(r.conservativeRecovery30)}**\n` +
    `- Aggressive monthly recovery target: **${formatMoney(r.aggressiveRecovery60)}**\n\n` +
    `### Breakdown\n\n` +
    `- Missed calls/month: ${r.missedCalls}\n` +
    `- Missed-call leak: ${formatMoney(r.missedCallRevenue)}\n` +
    `- Quote follow-up leak: ${formatMoney(r.quoteLeakRevenue)}\n` +
    `- Speed-to-lead leak: ${formatMoney(r.speedToLeadLeakRevenue)}\n\n` +
    `### Diagnosis\n\n` +
    snapshot.diagnosis.map((line) => `- ${line}`).join('\n') +
    `\n\n### Priorities\n\n` +
    snapshot.priorities.map((item) => `- **${item.impact}:** ${item.action}`).join('\n') +
    `\n\n### 30-day pilot plan\n\n` +
    snapshot.pilotPlan.map((line) => `- ${line}`).join('\n') +
    `\n\n### Assumptions\n\n` +
    `- Monthly calls: ${a.monthlyCalls}\n` +
    `- Missed-call rate: ${(a.missedCallRate * 100).toFixed(1)}%\n` +
    `- Average job value: ${formatMoney(a.averageJobValue)}\n` +
    `- Booking rate: ${(a.bookingRate * 100).toFixed(1)}%\n` +
    `- Quote count/month: ${a.quoteCount}\n` +
    `- Quote close rate: ${(a.quoteCloseRate * 100).toFixed(1)}%\n` +
    `- Average callback delay: ${a.averageCallbackDelayHours} hours\n\n` +
    `---\n\nBuilt by **Westside Union**. This estimate is directional, not financial advice.\n`
}

export function toHtml(snapshot) {
  const markdown = toMarkdown(snapshot)
  const body = markdown
    .replace(/^# (.*)$/gm, '<h1>$1</h1>')
    .replace(/^## (.*)$/gm, '<h2>$1</h2>')
    .replace(/^### (.*)$/gm, '<h3>$1</h3>')
    .replace(/^---$/gm, '<hr />')
    .replace(/^\- \*\*(.*?):\*\* (.*)$/gm, '<li><strong>$1:</strong> $2</li>')
    .replace(/^\- (.*)$/gm, '<li>$1</li>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .split('\n\n')
    .map((chunk) => chunk.startsWith('<') ? chunk : `<p>${chunk}</p>`)
    .join('\n')

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${snapshot.businessName} Revenue Leak Snapshot</title>
  <style>
    :root { color-scheme: dark; --bg:#09090b; --card:#141417; --ink:#f8f5ee; --muted:#a9a29a; --gold:#d8b46a; --line:rgba(255,255,255,.12); }
    body { margin:0; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background:radial-gradient(circle at top left, rgba(216,180,106,.16), transparent 32rem), var(--bg); color:var(--ink); }
    main { max-width: 860px; margin: 0 auto; padding: 56px 22px; }
    article { border:1px solid var(--line); background:rgba(20,20,23,.84); border-radius:28px; padding:34px; box-shadow:0 28px 80px rgba(0,0,0,.38); }
    h1 { font-size: clamp(2rem, 5vw, 4rem); line-height:1; margin:0 0 24px; letter-spacing:-.05em; }
    h2 { color:var(--gold); margin-top:34px; }
    h3 { margin-top:28px; }
    p, li { color:var(--muted); line-height:1.7; }
    strong { color:var(--ink); }
    ul { padding-left: 1.2rem; }
    hr { border:0; border-top:1px solid var(--line); margin:34px 0; }
  </style>
</head>
<body><main><article>${body}</article></main></body>
</html>`
}
