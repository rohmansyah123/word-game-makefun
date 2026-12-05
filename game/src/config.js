// Every tuning number and colour in one place. The playfield is a fixed
// 1280x720 logical area; the renderer scales it to the window, so no rule
// below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second. */
export const STEP = 1 / 60;

/** The falling-letter play area: eight columns between the side panels. */
export const BOARD = { x: 96, y: 64, width: 1088, height: 536, columns: 8 };
export const TILE = 34; // a falling tile's height, and a pile tile's height
export const FLOOR_Y = BOARD.y + BOARD.height; // 600: where piles rest
export const DANGER_Y = 150; // a pile reaching this high ends the game
export const TRAY_MAX = 7; // the tray holds at most seven letters
export const WORD_MIN = 3; // a banked word needs at least three letters

export const BASKET = { width: 168, height: 26, speed: 760, y: FLOOR_Y - 8 };

export const FALL = {
  baseSpeed: 95, // pixels a second at level 1
  speedPerLevel: 22,
  baseInterval: 0.92, // seconds between spawns at level 1
  intervalScale: 0.9, // spawn gap shrinks this much per level
  minInterval: 0.34,
  wildChance: 0.05, // a spawned tile is a wild star this often
  targetChance: 0.18, // a spawn feeds the next letter of the target word this often
};

/** Words banked before the level rises; speeds stop growing at max level. */
export const LEVEL = { wordsPerLevel: 3, max: 10, winAt: 6 };

/** The level's target word: banking it pays a bonus and clears more tiles. */
export const TARGET = { bonus: 25, clears: 4, minLen: 5, maxLen: 6 };

/** A banked word clears this many tiles off the top of every pile; a word of 5+ letters clears one more. */
export const SHOCKWAVE_CLEARS = 2;

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'wordfall.best';

export const PALETTE = {
  backdrop: '#0e2a33',
  board: '#123540',
  boardEdge: '#1d4a58',
  panel: '#0b2027',
  tile: '#f7ead0',
  tileEdge: '#c9a86a',
  tileText: '#233028',
  wildTile: '#ffd166',
  wildText: '#5b3a00',
  basket: '#ff9f43',
  basketEdge: '#e07b1f',
  pile: '#7fb069',
  danger: '#ef476f',
  dangerSoft: '#ef476f55',
  text: '#f4f1e6',
  muted: '#9fc3c9',
  accent: '#ffd166',
  good: '#7bf1a8',
  bad: '#ff6b6b',
  traySlot: '#1d4a58',
  trayEdge: '#2f6b7c',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
