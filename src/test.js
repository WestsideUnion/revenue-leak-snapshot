import assert from 'node:assert/strict'
import { calculateSnapshot } from './calculate.js'
import { toMarkdown } from './report.js'

const result = calculateSnapshot({
  monthlyCalls: 500,
  missedCallRate: 0.12,
  averageJobValue: 425,
  bookingRate: 0.35,
  quoteCount: 40,
  quoteCloseRate: 0.25,
  averageCallbackDelayHours: 6,
})

assert.equal(result.results.missedCalls, 60)
assert.equal(result.results.monthlyLeak > 0, true)
assert.equal(result.risk.level, 'critical')
assert.equal(result.priorities.length > 0, true)
assert.match(toMarkdown(result), /Westside Union Revenue Leak Snapshot/)
console.log('PASS')
