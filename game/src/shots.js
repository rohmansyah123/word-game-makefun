// The screenshot scenes behind ?shot=start|play|word|end. Each one plays the
// real rules forward from a fresh world for a fixed stretch, steered by a
// simple autopilot, so the frame is what a short game really looks like and
// the same seed always gives the same frame.
import { BOARD, STEP } from './config.js';
import { findWordInTray } from './words.js';
import { EVENT_OVER, discardTrayLetter, resetWorld, stepWorld, submitTray } from './world.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

const START_SECONDS = 6;
const PLAY_SECONDS = 24;
const WORD_LIMIT_SECONDS = 90;
const END_LIMIT_SECONDS = 600;
const SAMPLE = STEP;

/** The x of the lowest falling tile, or the board centre when none falls. */
function lowestTileX(world) {
  let lowest = null;
  for (const tile of world.falling) {
    if (lowest === null || tile.y > lowest.y) lowest = tile;
  }
  if (lowest === null) return BOARD.x + BOARD.width / 2;
  return BOARD.x + (lowest.column + 0.5) * (BOARD.width / BOARD.columns);
}

/**
 * One autopilot tick: chase the lowest falling tile, bank the tray the
 * moment it spells a word, and drop the last letter when the tray is full
 * of nonsense. Returns the move (-1, 0, 1) for this tick.
 */
function autopilot(world) {
  const found = world.tray.length >= 3 ? findWordInTray(world.tray) : null;
  if (found !== null) submitTray(world);
  else if (world.tray.length >= 7) discardTrayLetter(world, -1);
  const target = lowestTileX(world);
  const centre = world.basketX + 84;
  if (target > centre + 10) return 1;
  if (target < centre - 10) return -1;
  return 0;
}

/** A careless pilot for the end scene: it never moves the basket at all. */
function idlePilot() {
  return 0;
}

/**
 * Set `world` to the named scene (start, play, word or end; any other name
 * is start) and return the screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  resetWorld(world);
  if (name !== 'play' && name !== 'word' && name !== 'end') {
    for (let t = 0; t < START_SECONDS; t += SAMPLE) stepWorld(world, SAMPLE, 0, null);
    return { screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'end') {
    for (let t = 0; t < END_LIMIT_SECONDS; t += SAMPLE) {
      if (stepWorld(world, SAMPLE, idlePilot(), null) & EVENT_OVER) break;
    }
    return { screen: SCREEN_OVER, best: world.score };
  }
  if (name === 'word') {
    // Play until a word is banked, then a breath more, so the "WORD!"
    // banner and the cleared piles are in the frame. (The autopilot banks
    // inside its own move, so watch the word count, not the step's events.)
    const bankedBefore = world.wordsBanked;
    for (let t = 0; t < WORD_LIMIT_SECONDS; t += SAMPLE) {
      stepWorld(world, SAMPLE, autopilot(world), null);
      if (world.wordsBanked > bankedBefore) {
        for (let k = 0; k < 12; k += 1) stepWorld(world, SAMPLE, 0, null);
        break;
      }
      if (world.over) break;
    }
    return { screen: world.over ? SCREEN_OVER : SCREEN_PLAY, best: world.score };
  }
  for (let t = 0; t < PLAY_SECONDS; t += SAMPLE) {
    if (stepWorld(world, SAMPLE, autopilot(world), null) & EVENT_OVER) break;
  }
  return { screen: world.over ? SCREEN_OVER : SCREEN_PLAY, best: world.score };
}
