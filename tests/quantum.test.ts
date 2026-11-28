import { test } from 'node:test'
import assert from 'node:assert/strict'
import { applyGate, bellShot, interference, measure, zero } from '../src/quantum.ts'

test('H creates equal probabilities and HZH flips |0⟩', () => {
  const superposition = applyGate(zero, 'H')
  assert.ok(Math.abs(superposition[1] ** 2 - 0.5) < 1e-12)
  assert.equal(measure(applyGate(superposition, 'H'), 0.7), 0)
  assert.equal(measure(applyGate(applyGate(superposition, 'Z'), 'H'), 0.3), 1)
  assert.equal(measure(applyGate(zero, 'X'), 0), 1)
})

test('interference returns the expected probabilities', () => {
  for (const [phase, expected] of [[0,1], [90,0.5], [180,0], [270,0.5], [360,1]]) {
    assert.ok(Math.abs(interference(phase) - expected) < 1e-12)
  }
})

test('Phi+ samples agree in the same basis and allow every pair in different bases', () => {
  for (const alice of [0.1, 0.9]) {
    assert.equal(bellShot(true, () => alice), alice < .5 ? '00' : '11')
    for (const bob of [0.1, 0.9]) {
      const sequence = [alice, bob].values()
      assert.equal(bellShot(false, () => sequence.next().value!), `${Number(alice >= .5)}${Number(bob >= .5)}`)
    }
  }
})
