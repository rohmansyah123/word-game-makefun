// Everything Wordfall draws, on one canvas: the title screen with its
// how-to-play panel, the board in play, the pause veil and the game-over
// panel. The renderer only reads the world; it never changes it.
import { BASKET, BOARD, DANGER_Y, FIELD, FLOOR_Y, PALETTE, TILE, TRAY_MAX, FONT } from './config.js';
import { WILD } from './words.js';
import { comboMultiplier, letterScore, pileTopY } from './world.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSE = 'pause';
export const SCREEN_OVER = 'over';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function columnWidth() {
  return BOARD.width / BOARD.columns;
}

function tileFace(ctx, x, y, w, h, letter, wild, small, mark) {
  // mark: 'dealer' (a real word's letter: gold outline) or 'target'
  // (the target word's letter: gold tile, its letter shown).
  const target = mark === 'target';
  ctx.fillStyle = wild || target ? PALETTE.wildTile : PALETTE.tile;
  rr(ctx, x, y, w, h, 7);
  ctx.fill();
  ctx.strokeStyle = target || wild ? '#c98f1b' : mark === 'dealer' ? PALETTE.accent : PALETTE.tileEdge;
  ctx.lineWidth = mark === 'dealer' ? 3 : 2;
  ctx.stroke();
  ctx.fillStyle = wild || target ? PALETTE.wildText : PALETTE.tileText;
  ctx.font = `bold ${small ? 20 : 24}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, x + w / 2, y + h / 2 + 1);
  if (!small) {
    ctx.font = `bold 11px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.fillStyle = wild ? '#8a5c00' : '#7a6a4f';
    ctx.fillText(String(letterScore(letter)), x + w - 5, y + h - 7);
  }
}

function drawBoard(ctx, world) {
  ctx.fillStyle = PALETTE.board;
  rr(ctx, BOARD.x, BOARD.y, BOARD.width, BOARD.height, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.boardEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  // Column guides.
  ctx.strokeStyle = '#1d4a5855';
  ctx.lineWidth = 1;
  for (let c = 1; c < BOARD.columns; c += 1) {
    const x = BOARD.x + c * columnWidth();
    ctx.beginPath();
    ctx.moveTo(x, BOARD.y + 8);
    ctx.lineTo(x, FLOOR_Y - 4);
    ctx.stroke();
  }
  // Danger line.
  ctx.save();
  ctx.strokeStyle = PALETTE.danger;
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(BOARD.x + 6, DANGER_Y);
  ctx.lineTo(BOARD.x + BOARD.width - 6, DANGER_Y);
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = PALETTE.danger;
  ctx.font = `bold 13px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('▲ DANGER LINE — a pile touching this ends the run', BOARD.x + 12, DANGER_Y - 8);
  // Floor.
  ctx.fillStyle = PALETTE.boardEdge;
  ctx.fillRect(BOARD.x, FLOOR_Y, BOARD.width, 4);
}

function drawPiles(ctx, world) {
  const w = columnWidth() - 10;
  for (let c = 0; c < BOARD.columns; c += 1) {
    const letters = world.pileLetters[c];
    for (let i = 0; i < letters.length; i += 1) {
      const x = BOARD.x + c * columnWidth() + 5;
      const y = FLOOR_Y - (i + 1) * TILE;
      ctx.fillStyle = '#6da25e';
      rr(ctx, x, y + 2, w, TILE - 4, 6);
      ctx.fill();
      ctx.fillStyle = '#eef7e6';
      ctx.font = `bold 18px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(letters[i], x + w / 2, y + TILE / 2 + 2);
    }
  }
}

function drawFalling(ctx, world) {
  const w = columnWidth() - 10;
  for (const tile of world.falling) {
    const x = BOARD.x + tile.column * columnWidth() + 5;
    const mark = tile.targetLetter ? 'target' : tile.dealer ? 'dealer' : null;
    tileFace(ctx, x, tile.y, w, TILE, tile.letter, tile.wild, false, mark);
  }
}

function drawBasket(ctx, world) {
  const x = world.basketX;
  const y = BASKET.y;
  ctx.fillStyle = PALETTE.basketEdge;
  rr(ctx, x - 4, y + 8, BASKET.width + 8, BASKET.height - 4, 8);
  ctx.fill();
  ctx.fillStyle = PALETTE.basket;
  rr(ctx, x, y, BASKET.width, BASKET.height, 8);
  ctx.fill();
  ctx.fillStyle = '#5b2d00';
  ctx.font = `bold 13px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('◖ CATCH ◗', x + BASKET.width / 2, y + BASKET.height / 2 + 1);
}

function drawTray(ctx, world, screen) {
  const slot = 62;
  const gap = 8;
  const total = TRAY_MAX * slot + (TRAY_MAX - 1) * gap;
  const startX = FIELD.width / 2 - total / 2;
  const y = 630;
  const shakeX = world.shake > 0 ? Math.sin(world.time * 60) * 5 * (world.shake / 0.35) : 0;
  const preview = world.preview;
  const inPreview = preview !== null ? new Set(preview.indices) : null;
  ctx.save();
  ctx.translate(shakeX, 0);
  for (let i = 0; i < TRAY_MAX; i += 1) {
    const x = startX + i * (slot + gap);
    ctx.fillStyle = PALETTE.traySlot;
    rr(ctx, x, y, slot, slot, 8);
    ctx.fill();
    ctx.strokeStyle = world.badFlash > 0 ? PALETTE.bad : PALETTE.trayEdge;
    ctx.lineWidth = 2;
    ctx.stroke();
    // The letters of the word the tray spells right now get a gold ring,
    // so the player sees what SPACE will bank before pressing it.
    if (inPreview !== null && inPreview.has(i)) {
      ctx.strokeStyle = PALETTE.accent;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    const letter = world.tray[i];
    if (letter !== undefined) tileFace(ctx, x + 4, y + 4, slot - 8, slot - 8, letter, letter === WILD, true);
    // A slot holding one of the target word's letters gets a gold bar
    // underneath, so the player can see — and protect — the letters the
    // target still needs.
    if (world.targetIndices !== null && world.targetIndices.includes(i)) {
      ctx.fillStyle = PALETTE.accent;
      ctx.fillRect(x + 10, y + slot - 3, slot - 20, 3);
    }
  }
  ctx.restore();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  if (preview !== null) {
    ctx.fillStyle = PALETTE.good;
    ctx.font = `bold 16px ${FONT}`;
    ctx.fillText(`✓ ${preview.word.toUpperCase()}  +${preview.points} — press SPACE to bank it!`, FIELD.width / 2, y + slot + 20);
  } else {
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `14px ${FONT}`;
    const hint = world.tray.length >= 3
      ? 'No word yet — keep catching, or BACKSPACE / click a letter to drop it'
      : 'Catch letters with the basket, then press SPACE to bank a word from the tray';
    ctx.fillText(hint, FIELD.width / 2, y + slot + 20);
  }
}

function drawHud(ctx, world, best) {
  ctx.fillStyle = PALETTE.text;
  ctx.font = `bold 26px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('WORDFALL', 24, 40);
  ctx.font = `bold 20px ${FONT}`;
  ctx.fillText(`SCORE  ${world.score}`, 250, 38);
  ctx.fillStyle = PALETTE.accent;
  ctx.fillText(`LEVEL ${world.level}`, 470, 38);
  ctx.fillStyle = PALETTE.text;
  ctx.fillText(`WORDS ${world.wordsBanked}`, 600, 38);
  ctx.fillStyle = world.combo >= 2 ? PALETTE.good : PALETTE.muted;
  ctx.fillText(`COMBO ×${comboMultiplier(world)}`, 740, 38);
  if (world.target !== null) {
    ctx.fillStyle = PALETTE.accent;
    ctx.fillText(`★ TARGET ${world.target.join('')}`, 900, 38);
  }
  ctx.fillStyle = PALETTE.muted;
  ctx.textAlign = 'right';
  ctx.fillText(`BEST ${best}`, 1256, 38);
  ctx.textAlign = 'left';
}

function drawPops(ctx, world) {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const pop of world.pops) {
    ctx.globalAlpha = Math.min(1, pop.ttl);
    ctx.fillStyle = PALETTE.good;
    ctx.font = `bold 30px ${FONT}`;
    ctx.fillText(pop.text, pop.x, pop.y);
  }
  ctx.globalAlpha = 1;
}

function drawBanners(ctx, world) {
  if (world.bankFlash > 0) {
    const alpha = Math.min(1, world.bankFlash);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = PALETTE.good;
    ctx.font = `bold 44px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`WORD!  ${world.bankFlashWord}  +${world.bankFlashPoints}`, FIELD.width / 2, 300);
    ctx.globalAlpha = 1;
  }
  if (world.levelFlash > 0) {
    ctx.globalAlpha = Math.min(1, world.levelFlash);
    ctx.fillStyle = PALETTE.accent;
    ctx.font = `bold 26px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`LEVEL ${world.level} — the rain falls faster!`, FIELD.width / 2, 352);
    ctx.globalAlpha = 1;
  }
  if (world.targetFlash > 0) {
    ctx.globalAlpha = Math.min(1, world.targetFlash);
    ctx.fillStyle = PALETTE.accent;
    ctx.font = `bold 26px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`★ TARGET WORD!  ${world.targetFlashWord}  +${world.targetFlashPoints} bonus ★`, FIELD.width / 2, 404);
    ctx.globalAlpha = 1;
  }
  if (world.badFlash > 0) {
    ctx.globalAlpha = Math.min(1, world.badFlash);
    ctx.fillStyle = PALETTE.bad;
    ctx.font = `bold 24px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Not a word — try another order, or drop a letter', FIELD.width / 2, 300);
    ctx.globalAlpha = 1;
  }
  if (world.won) {
    ctx.fillStyle = PALETTE.accent;
    ctx.font = `bold 18px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('★ WORD MASTER — you reached level 6! Keep playing for a bigger score ★', FIELD.width / 2, 58);
  }
}

function panel(ctx, x, y, w, h) {
  ctx.fillStyle = '#0b2027ee';
  rr(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.strokeStyle = PALETTE.boardEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawTitle(ctx, world, best) {
  ctx.fillStyle = '#0e2a33cc';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  panel(ctx, 190, 96, 900, 528);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PALETTE.accent;
  ctx.font = `bold 64px ${FONT}`;
  ctx.fillText('WORDFALL', FIELD.width / 2, 168);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `22px ${FONT}`;
  ctx.fillText('Letters rain down. Catch them. Spell words. Blast the piles.', FIELD.width / 2, 202);
  const lines = [
    ['THE TWIST', 'The rain deals you real words, letter by letter — catch each word’s letters in order.'],
    ['', 'Every word you bank blasts tiles off every pile — longer words blast more.'],
    ['TARGET WORD', 'Each level names a target word — the rain feeds you its letters. Bank it for +25 and a 4-tile blast.'],
    ['HOW TO PLAY', 'Move the basket with ← → / A D, the mouse, or a finger drag. Caught letters fill the tray.'],
    ['', 'Press SPACE when the tray’s letters spell a real word (3–7 letters) reading left to right —'],
    ['', 'only that word leaves the tray, and the rest stays for the next one.'],
    ['', 'Letters that miss the basket pile up. A pile touching the red DANGER LINE ends the run.'],
    ['WILD STAR ★', 'Counts as any letter. Rare letters J · Q · X · Z are worth 8–10 points.'],
    ['COMBOS', 'Bank words back-to-back to raise your combo multiplier. Level up every 3 words.'],
    ['CONTROLS', '← → / A D or mouse — move basket · SPACE — bank word · BACKSPACE / click — drop a letter'],
    ['', 'P — pause · M — sound on/off · R — restart'],
  ];
  ctx.font = `17px ${FONT}`;
  let y = 240;
  for (const [head, text] of lines) {
    if (head !== '') {
      ctx.fillStyle = PALETTE.accent;
      ctx.font = `bold 16px ${FONT}`;
      ctx.textAlign = 'left';
      ctx.fillText(head, 230, y);
    }
    ctx.fillStyle = PALETTE.text;
    ctx.font = `17px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.fillText(text, head !== '' ? 380 : 380, y);
    y += 26;
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.good;
  ctx.font = `bold 22px ${FONT}`;
  ctx.fillText('Press ENTER or click to play', FIELD.width / 2, 566);
  if (best > 0) {
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `16px ${FONT}`;
    ctx.fillText(`Best score: ${best}`, FIELD.width / 2, 596);
  }
}

function drawOver(ctx, world, best) {
  ctx.fillStyle = '#0e2a33b8';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  panel(ctx, 340, 150, 600, 420);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PALETTE.danger;
  ctx.font = `bold 40px ${FONT}`;
  ctx.fillText('PILE HIT THE LINE!', FIELD.width / 2, 214);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `20px ${FONT}`;
  ctx.fillText('The letters piled up faster than your words could clear them.', FIELD.width / 2, 248);
  const rows = [
    ['SCORE', String(world.score)],
    ['BEST SCORE', String(Math.max(best, world.score))],
    ['WORDS BANKED', String(world.wordsBanked)],
    ['TARGET WORDS', String(world.targetBanked)],
    ['BEST WORD', world.bestWord === '' ? '—' : `${world.bestWord} (+${world.bestWordPoints})`],
    ['BEST COMBO', `×${Math.max(1, world.bestCombo)}`],
    ['LEVEL REACHED', String(world.level)],
  ];
  ctx.font = `bold 20px ${FONT}`;
  let y = 300;
  for (const [label, value] of rows) {
    ctx.fillStyle = PALETTE.muted;
    ctx.textAlign = 'right';
    ctx.fillText(label, 600, y);
    ctx.fillStyle = PALETTE.text;
    ctx.textAlign = 'left';
    ctx.fillText(value, 620, y);
    y += 32;
  }
  ctx.fillStyle = PALETTE.good;
  ctx.font = `bold 22px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('Press R or click to play again', FIELD.width / 2, 528);
}

function drawPause(ctx) {
  ctx.fillStyle = '#0e2a33b8';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.fillStyle = PALETTE.text;
  ctx.font = `bold 44px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('PAUSED', FIELD.width / 2, 340);
  ctx.font = `20px ${FONT}`;
  ctx.fillStyle = PALETTE.muted;
  ctx.fillText('Press P to keep playing', FIELD.width / 2, 384);
}

/** Draw the whole frame for `screen` over `world`. `best` is the saved best score. */
export function draw(ctx, world, screen, best) {
  ctx.fillStyle = PALETTE.backdrop;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  drawBoard(ctx, world);
  drawPiles(ctx, world);
  drawFalling(ctx, world);
  drawBasket(ctx, world);
  drawTray(ctx, world, screen);
  drawHud(ctx, world, best);
  drawPops(ctx, world);
  drawBanners(ctx, world);
  if (screen === SCREEN_TITLE) drawTitle(ctx, world, best);
  else if (screen === SCREEN_OVER) drawOver(ctx, world, best);
  else if (screen === SCREEN_PAUSE) drawPause(ctx);
}
