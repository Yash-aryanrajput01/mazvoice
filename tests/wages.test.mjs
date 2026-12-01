import test from 'node:test'
import assert from 'node:assert/strict'
import { estimate, sampleDraft } from '../src/utils/wages.ts'

const sample = sampleDraft('English').answers
test('sample uses days paid when actual receipts are omitted', () => {
  assert.deepEqual(estimate(sample), { worked: 26, paid: 20, unpaidDays: 6,
    rate: 200, expected: 5200, received: 4000, unpaid: 1200, supplied: false })
})

test('actual receipts take precedence, including explicit zero or excess payment', () => {
  assert.equal(estimate({ ...sample, received: '3650' }).unpaid, 1550)
  assert.equal(estimate({ ...sample, received: '0' }).unpaid, 5200)
  assert.equal(estimate({ ...sample, received: '5300' }).unpaid, 0)
})

test('paise and Devanagari digits calculate exactly', () => {
  const result = estimate({ ...sample, worked: '३', paid: '१', rate: '२००.१०' })
  assert.equal(result.unpaid, 400.20)
})

test('invalid numbers, impossible day counts and unsafe totals fail validation', () => {
  for (const invalid of [{ worked: '0' }, { worked: '2.5' }, { paid: '27' }, { paid: '-1' },
    { rate: '0' }, { received: '1e4' }, { rate: 'Infinity' }, { rate: '0.005' },
    { worked: '999999', rate: '999999999.99' }]) {
    assert.throws(() => estimate({ ...sample, ...invalid }))
  }
})

