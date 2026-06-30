# Westside Union Revenue Leak Snapshot

## Demo Plumbing Co.

**Risk level:** CRITICAL (80/100)

### Estimated leakage

- Monthly leak: **$11,666**
- Annualized leak: **$139,995**
- Conservative monthly recovery target: **$3,500**
- Aggressive monthly recovery target: **$7,000**

### Breakdown

- Missed calls/month: 60
- Missed-call leak: $8,925
- Quote follow-up leak: $510
- Speed-to-lead leak: $2,231

### Diagnosis

- The plumbing response system is likely losing jobs before a human conversation starts.
- Quote volume is high enough that follow-up discipline can materially change revenue.
- Callback delay is creating speed-to-lead leakage; competitors may be reaching buyers first.
- The leak is large enough to justify a focused 14-day recovery sprint.

### Priorities

- **high:** Create a same-day missed-call callback queue with a named owner.
- **high:** Set a callback SLA and track calls not returned within 15 minutes.
- **medium:** Add quote follow-up reminders at day 1, day 3, and day 7.
- **medium:** Review intake and dispatch handoff daily until leakage drops.

### 30-day pilot plan

- Week 1: measure missed calls, callback time, and quote follow-up ownership.
- Week 2: run a daily recovery queue for missed calls and stale quotes.
- Week 3: tighten dispatch handoff notes and owner accountability.
- Week 4: compare recovered opportunities and decide whether to automate deeper.

### Assumptions

- Monthly calls: 500
- Missed-call rate: 12.0%
- Average job value: $425
- Booking rate: 35.0%
- Quote count/month: 40
- Quote close rate: 25.0%
- Average callback delay: 6 hours

---

Built by **Westside Union**. This estimate is directional, not financial advice.
