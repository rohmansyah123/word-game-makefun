// Wordfall's front door: the canvas, the fixed-step loop, keyboard and
// mouse, and the screens (title, play, pause, game over). It also honours
// ?shot=start|play|word|end&seed=N, which stages one deterministic frame
// for the screenshots.
import { BEST_KEY, FIELD, STEP } from './config.js';
import { mulberry32 } from './random.js';
import { createWorld, discardTrayLetter, resetWorld, stepWorld, submitTray, EVENT_BAD_WORD, EVENT_CAUGHT, EVENT_LEVEL, EVENT_OVER, EVENT_WORD } from './world.js';
import { draw, SCREEN_OVER, SCREEN_PAUSE, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';
import { isMuted, setMuted, soundBad, soundCatch, soundClick, soundLevel, soundOver, soundWord } from './sound.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(location.search);
const shotName = params.get('shot');
const seed = Number(params.get('seed') ?? '1') || 1;
const world = createWorld(mulberry32(shotName ? seed : (Date.now() % 2147483647)));

let screen = SCREEN_TITLE;
let best = 0;
try {
  best = Number(localStorage.getItem(BEST_KEY) ?? '0') || 0;
} catch {
  best = 0;
}

function saveBest() {
  if (world.score > best) {
    best = world.score;
    try {
      localStorage.setItem(BEST_KEY, String(best));
    } catch {
      // Private mode or no storage: the score still shows this run.
    }
  }
}

function announce(text) {
  status.textContent = text;
}

function startGame() {
  resetWorld(world);
  screen = SCREEN_PLAY;
  announce(`Wordfall started. Target word is ${world.target.join('')}. Catch falling letters and spell words.`);
  soundClick();
}

function endGame() {
  screen = SCREEN_OVER;
  saveBest();
  announce(`Game over. Score ${world.score}, ${world.wordsBanked} words banked. Press R to play again.`);
  soundOver();
}

function playEvents(events) {
  if (events & EVENT_CAUGHT) soundCatch(world.tray.length);
  if (events & EVENT_WORD) {
    soundWord();
    const target = world.targetFlash > 0 ? ' Target word bonus!' : '';
    announce(`Word! ${world.bankFlashWord} for ${world.bankFlashPoints} points.${target} Score ${world.score}.`);
  }
  if (events & EVENT_BAD_WORD) {
    soundBad();
    announce('That is not a word. Try another order or drop a letter.');
  }
  if (events & EVENT_LEVEL) {
    soundLevel();
    announce(`Level ${world.level}. The rain falls faster.`);
  }
  if (events & EVENT_OVER) endGame();
}

// ---- input ----

const keys = new Set();
let mouseX = null; // logical x the basket chases, while the mouse is over the board
let mouseInside = false;

function logicalX(clientX) {
  const rect = canvas.getBoundingClientRect();
  return ((clientX - rect.left) / rect.width) * FIELD.width;
}

function logicalY(clientY) {
  const rect = canvas.getBoundingClientRect();
  return ((clientY - rect.top) / rect.height) * FIELD.height;
}

function trayIndexAt(x, y) {
  // The tray's seven slots, as drawn in render.js: 62px slots, 8px gaps,
  // centred, at y 630..692.
  if (y < 630 || y > 692) return -1;
  const slot = 62;
  const gap = 8;
  const total = 7 * slot + 6 * gap;
  const startX = FIELD.width / 2 - total / 2;
  if (x < startX || x > startX + total) return -1;
  const at = Math.floor((x - startX) / (slot + gap));
  const within = (x - startX) % (slot + gap);
  return within <= slot ? at : -1;
}

window.addEventListener('keydown', (event) => {
  if (['ArrowLeft', 'ArrowRight', ' '].includes(event.key)) event.preventDefault();
  if (event.repeat) return;
  const key = event.key.toLowerCase();
  keys.add(key);
  if (key === 'm') {
    setMuted(!isMuted());
    announce(isMuted() ? 'Sound off.' : 'Sound on.');
    return;
  }
  if (screen === SCREEN_TITLE && (key === 'enter' || key === ' ')) {
    startGame();
    return;
  }
  if (screen === SCREEN_OVER && (key === 'r' || key === 'enter' || key === ' ')) {
    startGame();
    return;
  }
  if (key === 'r' && (screen === SCREEN_PLAY || screen === SCREEN_PAUSE)) {
    startGame();
    return;
  }
  if (key === 'p' && (screen === SCREEN_PLAY || screen === SCREEN_PAUSE)) {
    screen = screen === SCREEN_PLAY ? SCREEN_PAUSE : SCREEN_PLAY;
    announce(screen === SCREEN_PAUSE ? 'Paused.' : 'Playing.');
    return;
  }
  if (screen !== SCREEN_PLAY) return;
  if (key === ' ' || key === 'enter') {
    playEvents(submitTray(world));
  } else if (key === 'backspace') {
    playEvents(discardTrayLetter(world, -1));
    soundClick();
  }
});

window.addEventListener('keyup', (event) => {
  keys.delete(event.key.toLowerCase());
});

canvas.addEventListener('mousemove', (event) => {
  mouseX = logicalX(event.clientX);
  mouseInside = true;
});

canvas.addEventListener('mouseleave', () => {
  mouseInside = false;
  mouseX = null;
});

canvas.addEventListener('click', (event) => {
  const x = logicalX(event.clientX);
  const y = logicalY(event.clientY);
  if (screen === SCREEN_TITLE || screen === SCREEN_OVER) {
    startGame();
    return;
  }
  if (screen !== SCREEN_PLAY) return;
  const at = trayIndexAt(x, y);
  if (at >= 0 && at < world.tray.length) {
    playEvents(discardTrayLetter(world, at));
    soundClick();
  }
});

// Touch: drag a finger to move the basket, tap the title or game-over
// screen to start. (A tap on a tray letter still discards it, through
// the click the browser sends after the touch.)
canvas.addEventListener('touchstart', (event) => {
  event.preventDefault();
  const touch = event.touches[0];
  if (!touch) return;
  mouseX = logicalX(touch.clientX);
  mouseInside = true;
  if (screen === SCREEN_TITLE || screen === SCREEN_OVER) startGame();
}, { passive: false });

canvas.addEventListener('touchmove', (event) => {
  event.preventDefault();
  const touch = event.touches[0];
  if (!touch) return;
  mouseX = logicalX(touch.clientX);
  mouseInside = true;
}, { passive: false });

canvas.addEventListener('touchend', () => {
  mouseInside = false;
  mouseX = null;
});

// ---- loop ----

function fitCanvas() {
  const scale = Math.min(window.innerWidth / FIELD.width, window.innerHeight / FIELD.height);
  canvas.width = Math.round(FIELD.width * scale * devicePixelRatio);
  canvas.height = Math.round(FIELD.height * scale * devicePixelRatio);
  canvas.style.width = `${Math.round(FIELD.width * scale)}px`;
  canvas.style.height = `${Math.round(FIELD.height * scale)}px`;
  ctx.setTransform(canvas.width / FIELD.width, 0, 0, canvas.height / FIELD.height, 0, 0);
}

window.addEventListener('resize', fitCanvas);
fitCanvas();

let last = performance.now();
let accumulator = 0;

function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (screen === SCREEN_PLAY) {
    accumulator += dt;
    while (accumulator >= STEP) {
      const move = (keys.has('arrowleft') || keys.has('a') ? -1 : 0) + (keys.has('arrowright') || keys.has('d') ? 1 : 0);
      const events = stepWorld(world, STEP, move, mouseInside ? mouseX : null);
      playEvents(events);
      accumulator -= STEP;
    }
  }
  draw(ctx, world, screen, best);
  requestAnimationFrame(frame);
}

if (shotName) {
  // A screenshot scene: stage the world, draw one frame, stop. The
  // document title carries the scene name so the shot is checkable.
  const staged = stageShot(shotName, world);
  screen = staged.screen;
  best = staged.best;
  document.title = `Wordfall — ${shotName}`;
  draw(ctx, world, screen, best);
  announce(`Wordfall screenshot scene: ${shotName}.`);
} else {
  announce('Wordfall. Press Enter or click to play.');
  requestAnimationFrame(frame);
}
