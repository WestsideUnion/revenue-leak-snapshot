#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { calculateSnapshot } from './calculate.js'

const file = process.argv[2]
if (!file) {
  console.error('Usage: revenue-leak-snapshot <input.json>')
  process.exit(1)
}

const input = JSON.parse(readFileSync(file, 'utf8'))
const snapshot = calculateSnapshot(input)
console.log(JSON.stringify(snapshot, null, 2))
