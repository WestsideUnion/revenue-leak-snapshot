#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs'
import { calculateSnapshot } from './calculate.js'
import { toHtml, toMarkdown } from './report.js'

const args = process.argv.slice(2)
const file = args.find((arg) => !arg.startsWith('--'))
const format = valueFor('--format') ?? 'json'
const out = valueFor('--out')

if (!file) {
  console.error('Usage: revenue-leak-snapshot <input.json> [--format json|md|html] [--out report.md]')
  process.exit(1)
}

const input = JSON.parse(readFileSync(file, 'utf8'))
const snapshot = calculateSnapshot(input)
const output = format === 'md' ? toMarkdown(snapshot) : format === 'html' ? toHtml(snapshot) : JSON.stringify(snapshot, null, 2)

if (out) writeFileSync(out, output)
else console.log(output)

function valueFor(flag) {
  const index = args.indexOf(flag)
  return index === -1 ? undefined : args[index + 1]
}
