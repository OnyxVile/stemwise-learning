import test from 'node:test'
import assert from 'node:assert'
import { magnitude, direction, add, dot } from './vector.js'
test('3-4-5', () => assert.equal(magnitude(3, 4), 5))
test('direction', () => assert.equal(direction(0, 2), 90))
test('add/dot', () => { assert.deepEqual(add({x:1,y:2},{x:3,y:4}), {x:4,y:6}); assert.equal(dot({x:1,y:2},{x:3,y:4}), 11) })
