export type Qubit = readonly [number, number]
export type Gate = 'H' | 'X' | 'Z'
export const zero: Qubit = [1, 0]

export function applyGate([a, b]: Qubit, gate: Gate): Qubit {
  switch (gate) {
    case 'H': return [(a + b) / Math.SQRT2, (a - b) / Math.SQRT2]
    case 'X': return [b, a]
    case 'Z': return [a, -b]
  }
}

export function measure(state: Qubit, random = Math.random()): 0 | 1 {
  const zeroWeight = state[0] ** 2
  const oneWeight = state[1] ** 2
  return random < zeroWeight / (zeroWeight + oneWeight) ? 0 : 1
}

export function interference(degrees: number): number {
  return Math.cos(degrees * Math.PI / 360) ** 2
}

export function bellShot(sameBasis: boolean, random = Math.random): string {
  const alice = Number(random() >= 0.5)
  const bob = sameBasis ? alice : Number(random() >= 0.5)
  return `${alice}${bob}`
}

export const percent = (probability: number) => `${Math.round(probability * 100)}%`
