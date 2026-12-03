// Wordfall's rules, kept apart from drawing and sound: a world is plain
// data, and step() moves it forward one fixed tick.
//
// The twist: letters rain down eight columns, and the rain deals real words
// letter by letter. Slide the basket to catch a word's letters in order
// into a seven-letter tray, then bank a real word with SPACE — any word you
// can read left to right in the tray counts, and only that word's letters
// leave the tray. A banked word scores and blasts one tile off the top of
// every pile; a letter that misses the basket lands on its column's pile
// instead, and a pile that climbs to the red danger line ends the run.
import { BASKET, BOARD, DANGER_Y, FALL, FLOOR_Y, LEVEL, SHOCKWAVE_CLEARS, TILE, TRAY_MAX } from './config.js';
import { LETTER_BAG, LETTER_VALUES, WILD, WILD_VALUE, findWordInTray, randomWord } from './words.js';
import { intBelow, weightedPick } from './random.js';

export const EVENT_NONE = 0;
export const EVENT_CAUGHT = 1 << 0;
export const EVENT_WORD = 1 << 1;
export const EVENT_BAD_WORD = 1 << 2;
export const EVENT_LEVEL = 1 << 3;
export const EVENT_OVER = 1 << 4;
export const EVENT_WIN = 1 << 5;
export const EVENT_DROPPED = 1 << 6;

/** A fresh world. `rng` is the seeded source from random.js. */
export function createWorld(rng) {
  return {
    rng,
    time: 0,
    level: 1,
    score: 0,
    combo: 0,
    bestCombo: 0,
    wordsBanked: 0,
    bestWord: '',
    bestWordPoints: 0,
    basketX: BOARD.x + BOARD.width / 2 - BASKET.width / 2,
    basketTarget: null, // mouse sets this; keyboard drives velocity instead
    falling: [], // { column, letter, y, speed, wild }
    piles: new Array(BOARD.columns).fill(0), // tiles stacked in each column
    pileLetters: Array.from({ length: BOARD.columns }, () => []),
    tray: [], // caught letters, in catch order
    dealer: null, // the word the rain is dealing right now, letter by letter
    dealerAt: 0,
    spawnIn: 1.2,
    over: false,
    won: false,
    bankFlash: 0, // seconds left showing the "WORD!" banner
    bankFlashWord: '',
    bankFlashPoints: 0,
    badFlash: 0, // seconds left shaking the tray after a wrong word
    shake: 0,
    levelFlash: 0,
    pops: [], // floating "+12" score notes { x, y, text, ttl }
  };
}

export function resetWorld(world) {
  const fresh = createWorld(world.rng);
  for (const key of Object.keys(fresh)) world[key] = fresh[key];
}

function columnWidth() {
  return BOARD.width / BOARD.columns;
}

function columnCentre(column) {
  return BOARD.x + column * columnWidth() + columnWidth() / 2;
}

function fallSpeed(world) {
  return FALL.baseSpeed + FALL.speedPerLevel * (world.level - 1);
}

function spawnInterval(world) {
  return Math.max(
    FALL.minInterval,
    FALL.baseInterval * Math.pow(FALL.intervalScale, world.level - 1),
  );
}

function spawnTile(world) {
  const column = intBelow(world.rng, BOARD.columns);
  // Most spawns deal the next letter of one real word, in order, so the
  // player is usually chasing a word, not a jumble; the rest are filler
  // letters, with the occasional wild star.
  if (world.dealer === null || world.dealerAt >= world.dealer.length) {
    world.dealer = randomWord(world.rng);
    world.dealerAt = 0;
  }
  let letter;
  let wild = false;
  if (world.rng() < 0.55) {
    letter = world.dealer[world.dealerAt];
    world.dealerAt += 1;
  } else if (world.rng() < FALL.wildChance) {
    letter = WILD;
    wild = true;
  } else {
    letter = weightedPick(world.rng, LETTER_BAG);
  }
  world.falling.push({
    column,
    letter,
    wild,
    y: BOARD.y - TILE,
    speed: fallSpeed(world) * (0.9 + world.rng() * 0.25),
  });
}

/** The top of a column's pile, in pixels; FLOOR_Y when the pile is empty. */
export function pileTopY(world, column) {
  return FLOOR_Y - world.piles[column] * TILE;
}

/** Move the basket toward `x` (a logical x coordinate) at full speed. */
function moveBasketToward(world, x, dt) {
  const want = Math.max(BOARD.x, Math.min(BOARD.x + BOARD.width - BASKET.width, x - BASKET.width / 2));
  const diff = want - world.basketX;
  const step = BASKET.speed * dt;
  world.basketX += Math.abs(diff) <= step ? diff : Math.sign(diff) * step;
}

/** Drop one tile onto a column's pile; returns true when the pile hits the danger line. */
function pileTile(world, column, letter) {
  world.piles[column] += 1;
  world.pileLetters[column].push(letter);
  return pileTopY(world, column) <= DANGER_Y;
}

/** Bank the tray's word. Returns the event bits for this action. */
export function submitTray(world) {
  if (world.over || world.tray.length === 0) return EVENT_NONE;
  const found = findWordInTray(world.tray);
  if (found === null) {
    world.combo = 0;
    world.badFlash = 0.6;
    world.shake = 0.35;
    return EVENT_BAD_WORD;
  }
  // Only the word's letters leave the tray; stray letters stay for later.
  const runLetters = found.indices.map((i) => world.tray[i]);
  const word = found.word;
  const points = found.points * (1 + Math.floor(world.combo / 3));
  world.score += points;
  world.wordsBanked += 1;
  world.combo += 1;
  world.bestCombo = Math.max(world.bestCombo, world.combo);
  if (points > world.bestWordPoints) {
    world.bestWordPoints = points;
    world.bestWord = word.toUpperCase();
  }
  world.bankFlash = 1.4;
  world.bankFlashWord = word.toUpperCase();
  world.bankFlashPoints = points;
  world.pops.push({
    x: BOARD.x + BOARD.width / 2,
    y: FLOOR_Y - 90,
    text: `+${points}`,
    ttl: 1.2,
  });
  // Take the word's letters out of the tray, highest slot first so the
  // lower slots keep their places.
  for (let k = found.indices.length - 1; k >= 0; k -= 1) world.tray.splice(found.indices[k], 1);
  // The shockwave: one tile blasted off the top of every pile.
  for (let c = 0; c < BOARD.columns; c += 1) {
    for (let n = 0; n < SHOCKWAVE_CLEARS && world.piles[c] > 0; n += 1) {
      world.piles[c] -= 1;
      world.pileLetters[c].pop();
    }
  }
  let events = EVENT_WORD;
  const level = Math.min(LEVEL.max, 1 + Math.floor(world.wordsBanked / LEVEL.wordsPerLevel));
  if (level > world.level) {
    world.level = level;
    world.levelFlash = 1.6;
    events |= EVENT_LEVEL;
  }
  if (!world.won && world.level >= LEVEL.winAt) {
    world.won = true;
    events |= EVENT_WIN;
  }
  return events;
}

/** Throw one tray letter away: it lands on a random pile. */
export function discardTrayLetter(world, index) {
  if (world.over || world.tray.length === 0) return EVENT_NONE;
  const at = index < 0 || index >= world.tray.length ? world.tray.length - 1 : index;
  const letter = world.tray.splice(at, 1)[0];
  const column = intBelow(world.rng, BOARD.columns);
  const danger = pileTile(world, column, letter);
  if (danger) {
    world.over = true;
    return EVENT_DROPPED | EVENT_OVER;
  }
  return EVENT_DROPPED;
}

/**
 * One fixed tick. `move` is -1, 0 or 1 from the keys; `mouseX` is a logical
 * x the basket chases, or null. Returns event bits for this tick.
 */
export function stepWorld(world, dt, move, mouseX) {
  if (world.over) return EVENT_NONE;
  world.time += dt;
  let events = EVENT_NONE;

  if (mouseX !== null && mouseX !== undefined) moveBasketToward(world, mouseX, dt);
  else if (move !== 0) {
    world.basketX = Math.max(
      BOARD.x,
      Math.min(BOARD.x + BOARD.width - BASKET.width, world.basketX + move * BASKET.speed * dt),
    );
  }

  world.spawnIn -= dt;
  if (world.spawnIn <= 0) {
    spawnTile(world);
    world.spawnIn = spawnInterval(world) * (0.75 + world.rng() * 0.5);
  }

  const basketLeft = world.basketX;
  const basketRight = world.basketX + BASKET.width;
  const basketTop = BASKET.y;
  for (let i = world.falling.length - 1; i >= 0; i -= 1) {
    const tile = world.falling[i];
    tile.y += tile.speed * dt;
    const tileBottom = tile.y + TILE;
    const centre = columnCentre(tile.column);
    if (tileBottom >= basketTop && tile.y < basketTop + BASKET.height && centre >= basketLeft && centre <= basketRight) {
      // Caught: into the tray if there is room, else it bounces to the pile.
      world.falling.splice(i, 1);
      if (world.tray.length < TRAY_MAX) {
        world.tray.push(tile.letter);
        events |= EVENT_CAUGHT;
      } else if (pileTile(world, tile.column, tile.letter)) {
        world.over = true;
        events |= EVENT_OVER;
      }
      continue;
    }
    const top = pileTopY(world, tile.column);
    if (tileBottom >= top) {
      world.falling.splice(i, 1);
      if (pileTile(world, tile.column, tile.letter)) {
        world.over = true;
        events |= EVENT_OVER;
      }
    }
  }

  for (const key of ['bankFlash', 'badFlash', 'shake', 'levelFlash']) {
    if (world[key] > 0) world[key] = Math.max(0, world[key] - dt);
  }
  for (let i = world.pops.length - 1; i >= 0; i -= 1) {
    world.pops[i].ttl -= dt;
    world.pops[i].y -= 34 * dt;
    if (world.pops[i].ttl <= 0) world.pops.splice(i, 1);
  }
  return events;
}

/** Letter values shown on tiles, for the renderer's corner numbers. */
export function letterScore(letter) {
  return letter === WILD ? WILD_VALUE : LETTER_VALUES[letter] ?? 1;
}
