export function calculateSnapshot(input) {
  const businessName = input.businessName ?? 'Local Service Business'
  const segment = input.segment ?? 'local service'
  const monthlyCalls = number(input.monthlyCalls)
  const missedCallRate = percent(input.missedCallRate)
  const averageJobValue = number(input.averageJobValue)
  const bookingRate = percent(input.bookingRate)
  const quoteCount = number(input.quoteCount)
  const quoteCloseRate = percent(input.quoteCloseRate)
  const quoteFollowupLift = percent(input.quoteFollowupLift ?? 0.12)
  const afterHoursRate = percent(input.afterHoursRate ?? 0)
  const averageCallbackDelayHours = number(input.averageCallbackDelayHours ?? 0)

  const missedCalls = monthlyCalls * missedCallRate
  const afterHoursCalls = monthlyCalls * afterHoursRate
  const missedCallRevenue = missedCalls * bookingRate * averageJobValue
  const quoteLeakRevenue = quoteCount * quoteCloseRate * quoteFollowupLift * averageJobValue
  const delayPenalty = callbackDelayPenalty(averageCallbackDelayHours)
  const speedToLeadLeakRevenue = monthlyCalls * bookingRate * averageJobValue * delayPenalty
  const monthlyLeak = missedCallRevenue + quoteLeakRevenue + speedToLeadLeakRevenue
  const annualizedLeak = monthlyLeak * 12

  const score = scoreLeakRisk({ missedCallRate, quoteCount, averageCallbackDelayHours, monthlyLeak })

  return {
    brand: 'Westside Union Revenue Leak Snapshot',
    businessName,
    segment,
    generatedAt: new Date().toISOString(),
    assumptions: {
      monthlyCalls,
      missedCallRate,
      averageJobValue,
      bookingRate,
      quoteCount,
      quoteCloseRate,
      quoteFollowupLift,
      afterHoursRate,
      averageCallbackDelayHours,
    },
    results: {
      missedCalls: round(missedCalls),
      afterHoursCalls: round(afterHoursCalls),
      missedCallRevenue: money(missedCallRevenue),
      quoteLeakRevenue: money(quoteLeakRevenue),
      speedToLeadLeakRevenue: money(speedToLeadLeakRevenue),
      monthlyLeak: money(monthlyLeak),
      annualizedLeak: money(annualizedLeak),
      conservativeRecovery30: money(monthlyLeak * 0.3),
      aggressiveRecovery60: money(monthlyLeak * 0.6),
    },
    risk: score,
    diagnosis: buildDiagnosis({ missedCallRate, quoteCount, averageCallbackDelayHours, monthlyLeak, segment }),
    priorities: buildPriorities({ missedCallRate, quoteCount, averageCallbackDelayHours, monthlyLeak }),
    pilotPlan: buildPilotPlan(),
  }
}

export function formatMoney(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
}

function scoreLeakRisk({ missedCallRate, quoteCount, averageCallbackDelayHours, monthlyLeak }) {
  let points = 0
  if (missedCallRate >= 0.15) points += 35
  else if (missedCallRate >= 0.08) points += 24
  else if (missedCallRate >= 0.04) points += 12

  if (quoteCount >= 40) points += 25
  else if (quoteCount >= 15) points += 15
  else if (quoteCount >= 5) points += 6

  if (averageCallbackDelayHours >= 24) points += 25
  else if (averageCallbackDelayHours >= 4) points += 16
  else if (averageCallbackDelayHours >= 1) points += 8

  if (monthlyLeak >= 10000) points += 15
  else if (monthlyLeak >= 3000) points += 10
  else if (monthlyLeak >= 1000) points += 5

  const score = Math.min(100, points)
  const level = score >= 75 ? 'critical' : score >= 50 ? 'high' : score >= 25 ? 'moderate' : 'baseline'
  return { score, level }
}

function callbackDelayPenalty(hours) {
  if (hours >= 24) return 0.08
  if (hours >= 8) return 0.05
  if (hours >= 4) return 0.03
  if (hours >= 1) return 0.015
  return 0
}

function buildDiagnosis({ missedCallRate, quoteCount, averageCallbackDelayHours, monthlyLeak, segment }) {
  const lines = []
  if (missedCallRate >= 0.08) lines.push(`The ${segment} response system is likely losing jobs before a human conversation starts.`)
  if (quoteCount >= 15) lines.push('Quote volume is high enough that follow-up discipline can materially change revenue.')
  if (averageCallbackDelayHours >= 4) lines.push('Callback delay is creating speed-to-lead leakage; competitors may be reaching buyers first.')
  if (monthlyLeak >= 3000) lines.push('The leak is large enough to justify a focused 14-day recovery sprint.')
  if (!lines.length) lines.push('No severe leak is visible from the provided assumptions; start by measuring missed calls and quote follow-ups for 30 days.')
  return lines
}

function buildPriorities({ missedCallRate, quoteCount, averageCallbackDelayHours, monthlyLeak }) {
  const priorities = []
  if (missedCallRate >= 0.08) priorities.push({ impact: 'high', action: 'Create a same-day missed-call callback queue with a named owner.' })
  if (averageCallbackDelayHours >= 1) priorities.push({ impact: 'high', action: 'Set a callback SLA and track calls not returned within 15 minutes.' })
  if (quoteCount >= 10) priorities.push({ impact: 'medium', action: 'Add quote follow-up reminders at day 1, day 3, and day 7.' })
  if (monthlyLeak >= 3000) priorities.push({ impact: 'medium', action: 'Review intake and dispatch handoff daily until leakage drops.' })
  if (!priorities.length) priorities.push({ impact: 'baseline', action: 'Track missed calls and quote follow-ups for 30 days to establish a baseline.' })
  return priorities
}

function buildPilotPlan() {
  return [
    'Week 1: measure missed calls, callback time, and quote follow-up ownership.',
    'Week 2: run a daily recovery queue for missed calls and stale quotes.',
    'Week 3: tighten dispatch handoff notes and owner accountability.',
    'Week 4: compare recovered opportunities and decide whether to automate deeper.',
  ]
}

function number(value) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

function percent(value) {
  const parsed = number(value)
  return parsed > 1 ? parsed / 100 : parsed
}

function money(value) {
  return Math.round(value)
}

function round(value) {
  return Math.round(value * 10) / 10
}
