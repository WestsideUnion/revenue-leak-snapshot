import assert from 'node:assert/strict'
import { calculateSnapshot } from './calculate.js'

const result = calculateSnapshot({
  monthlyCalls: 500,
  missedCallRate: 0.12,
  averageJobValue: 425,
  bookingRate: 0.35,
  quoteCount: 40,
  quoteCloseRate: 0.25,
})

assert.equal(result.results.missedCalls, 60)
assert.equal(result.results.monthlyLeak > 0, true)
assert.equal(result.priorities.length > 0, true)
console.log('PASS')
