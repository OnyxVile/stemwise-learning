import test from 'node:test'
import assert from 'node:assert'
import { elements } from './elements.js'
test('118 elements, electrons add up, unique table positions', () => {
  assert.equal(elements.length, 118)
  for (const e of elements) assert.equal(e.shells.reduce((a, b) => a + b, 0), e.z, e.symbol)
  assert.equal(new Set(elements.map(e => e.row + ',' + e.col)).size, 118)
  assert.deepEqual(elements[5].shells, [2, 4]); assert.deepEqual(elements[25].shells, [2, 8, 14, 2])
})
