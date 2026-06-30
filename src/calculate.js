export function calculateSnapshot(input) {
  const monthlyCalls = number(input.monthlyCalls)
  const missedCallRate = percent(input.missedCallRate)
  const averageJobValue = number(input.averageJobValue)
  const bookingRate = percent(input.bookingRate)
  const quoteCount = number(input.quoteCount)
  const quoteCloseRate = percent(input.quoteCloseRate)
  const quoteFollowupLift = percent(input.quoteFollowupLift ?? 0.12)

  const missedCalls = monthlyCalls * missedCallRate
  const missedCallRevenue = missedCalls * bookingRate * averageJobValue
  const quoteLeakRevenue = quoteCount * quoteCloseRate * quoteFollowupLift * averageJobValue
  const monthlyLeak = missedCallRevenue + quoteLeakRevenue

  return {
    businessName: input.businessName ?? 'Local Service Business',
    assumptions: {
      monthlyCalls,
      missedCallRate,
      averageJobValue,
      bookingRate,
      quoteCount,
      quoteCloseRate,
      quoteFollowupLift,
    },
    results: {
      missedCalls: round(missedCalls),
      missedCallRevenue: money(missedCallRevenue),
      quoteLeakRevenue: money(quoteLeakRevenue),
      monthlyLeak: money(monthlyLeak),
      annualizedLeak: money(monthlyLeak * 12),
    },
    priorities: buildPriorities(missedCallRate, quoteCount, monthlyLeak),
  }
}

function buildPriorities(missedCallRate, quoteCount, monthlyLeak) {
  const priorities = []
  if (missedCallRate >= 0.08) priorities.push('Create a same-day missed-call callback queue.')
  if (quoteCount >= 10) priorities.push('Add quote follow-up reminders with clear owner and due date.')
  if (monthlyLeak >= 3000) priorities.push('Review intake and dispatch handoff daily until leakage drops.')
  if (!priorities.length) priorities.push('Track missed calls and quote follow-ups for 30 days to establish a baseline.')
  return priorities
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
