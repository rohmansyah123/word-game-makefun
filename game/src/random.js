// A tiny seeded random source, so the same seed always deals the same game.
// Wordfall never calls Math.random for gameplay: the live game seeds from the
// clock, the screenshot scenes seed from the URL, and both play the same code.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick one entry from `bag`, where each entry is [value, weight]. */
export function weightedPick(rng, bag) {
  let total = 0;
  for (let i = 0; i < bag.length; i += 1) total += bag[i][1];
  let roll = rng() * total;
  for (let i = 0; i < bag.length; i += 1) {
    roll -= bag[i][1];
    if (roll <= 0) return bag[i][0];
  }
  return bag[bag.length - 1][0];
}

/** An integer in [0, n). */
export function intBelow(rng, n) {
  return Math.floor(rng() * n);
}
