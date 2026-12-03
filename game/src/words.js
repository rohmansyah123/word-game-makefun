// The word list Wordfall plays with: plain everyday English words, written out
// here by hand. Only words of 3 to 7 letters are in play, because the tray
// holds seven letters. The game never fetches a dictionary; this list is it.
export const WORDS = new Set([
  // 3 letters
  'cat', 'dog', 'sun', 'run', 'fun', 'top', 'hat', 'pen', 'cup', 'box', 'bed',
  'egg', 'ice', 'jam', 'key', 'leg', 'map', 'net', 'owl', 'pig', 'rat', 'sea',
  'sky', 'tea', 'toy', 'web', 'zip', 'ant', 'bee', 'cow', 'fox', 'hen', 'pie',
  'car', 'bus', 'bag', 'bat', 'ball', 'bell', 'bird', 'fish', 'frog', 'lion',
  'bear', 'wolf', 'moon', 'star', 'rain', 'snow', 'wind', 'fire', 'rock',
  'tree', 'leaf', 'book', 'song', 'game', 'play', 'jump', 'swim', 'sing',
  'read', 'cook', 'bake', 'cake', 'milk', 'rice', 'corn', 'bean', 'apple',
  'grape', 'lemon', 'peach', 'melon', 'bread', 'cheese', 'honey', 'candy',
  'house', 'home', 'door', 'wall', 'roof', 'room', 'chair', 'table', 'lamp',
  'clock', 'phone', 'watch', 'shoe', 'shirt', 'dress', 'pants', 'coat',
  'glove', 'scarf', 'ring', 'gold', 'silver', 'happy', 'smile', 'laugh',
  'dream', 'sleep', 'wake', 'light', 'dark', 'bright', 'warm', 'cold',
  'fast', 'slow', 'big', 'small', 'tall', 'short', 'long', 'round', 'sharp',
  'soft', 'hard', 'sweet', 'sour', 'fresh', 'clean', 'brave', 'kind', 'calm',
  'free', 'rich', 'poor', 'young', 'old', 'new', 'true', 'good', 'best',
  'love', 'hope', 'joy', 'peace', 'luck', 'magic', 'music', 'dance', 'story',
  'world', 'earth', 'ocean', 'river', 'lake', 'beach', 'sand', 'island',
  'forest', 'garden', 'flower', 'rose', 'tulip', 'grass', 'cloud', 'storm',
  'thunder', 'rainbow', 'winter', 'summer', 'spring', 'autumn', 'morning',
  'evening', 'night', 'today', 'tomorrow', 'yesterday', 'friend', 'family',
  'mother', 'father', 'sister', 'brother', 'baby', 'child', 'people',
  'school', 'teacher', 'student', 'lesson', 'pencil', 'paper', 'letter',
  'word', 'number', 'picture', 'colour', 'purple', 'orange', 'yellow',
  'green', 'blue', 'red', 'pink', 'white', 'black', 'brown', 'grey',
  // 4-7 letters, everyday things and actions
  'planet', 'rocket', 'castle', 'bridge', 'market', 'village', 'city',
  'street', 'garden', 'kitchen', 'window', 'mirror', 'candle', 'lantern',
  'ticket', 'journey', 'travel', 'wander', 'climb', 'crawl', 'fly', 'soar',
  'glide', 'drift', 'float', 'splash', 'dive', 'sail', 'row', 'ride', 'drive',
  'walk', 'hike', 'march', 'dance', 'twirl', 'spin', 'swing', 'slide',
  'bounce', 'catch', 'throw', 'kick', 'push', 'pull', 'lift', 'carry',
  'build', 'make', 'craft', 'paint', 'draw', 'write', 'count', 'spell',
  'think', 'learn', 'teach', 'study', 'watch', 'listen', 'speak', 'talk',
  'whisper', 'shout', 'laugh', 'smile', 'cry', 'yawn', 'blink', 'wink',
  'taste', 'smell', 'touch', 'feel', 'heal', 'help', 'share', 'give', 'take',
  'keep', 'find', 'seek', 'hide', 'search', 'open', 'close', 'lock', 'key',
  'apple', 'banana', 'cherry', 'mango', 'orange', 'papaya', 'peach',
  'carrot', 'potato', 'tomato', 'onion', 'pepper', 'butter', 'sugar',
  'coffee', 'juice', 'water', 'pizza', 'pasta', 'salad', 'soup', 'snack',
  'cookie', 'muffin', 'donut', 'candy', 'vanilla',
  'guitar', 'piano', 'violin', 'drum', 'flute', 'trumpet', 'singer',
  'melody', 'rhythm', 'harmony', 'concert', 'theatre', 'cinema', 'movie',
  'actor', 'artist', 'painter', 'poet', 'writer', 'reader', 'author',
  'doctor', 'nurse', 'farmer', 'baker', 'driver', 'pilot', 'sailor',
  'soldier', 'captain', 'leader', 'hero', 'giant', 'pirate', 'wizard',
  'dragon', 'unicorn', 'monster', 'ghost', 'vampire', 'zombie', 'robot',
  'alien', 'rocket', 'planet', 'galaxy', 'comet', 'meteor', 'eclipse',
  'volcano', 'tornado', 'valley', 'desert', 'jungle', 'meadow', 'prairie', 'canyon',
  'journey', 'voyage', 'adventure', 'treasure', 'pirate', 'sailor',
  'library', 'museum', 'palace', 'temple', 'church', 'mosque', 'tower',
  'bridge', 'castle', 'kingdom', 'empire', 'village', 'town',
  'market', 'bakery', 'cafe', 'hotel', 'airport', 'station',
  'bicycle', 'motor', 'engine', 'wheel', 'brake', 'helmet', 'jacket',
  'pocket', 'button', 'zipper', 'ribbon', 'crown', 'jewel', 'diamond',
  'emerald', 'ruby', 'pearl', 'crystal', 'marble', 'velvet', 'silk',
  'cotton', 'leather', 'plastic', 'metal', 'wooden', 'golden', 'silver',
  'bronze', 'copper', 'iron', 'steel', 'glass', 'mirror', 'window',
  'curtain', 'carpet', 'pillow', 'blanket', 'towel', 'soap', 'shampoo',
  'camera', 'photo', 'album', 'frame', 'poster', 'ticket',
  'weekend', 'morning', 'sunrise', 'sunset',
  'firefly', 'ladybug', 'spider',
  'giraffe', 'penguin', 'dolphin', 'whale', 'shark', 'octopus',
  'turtle', 'rabbit', 'hamster', 'kitten', 'puppy', 'monkey', 'donkey',
  'buffalo', 'leopard', 'cheetah', 'jaguar', 'panther', 'falcon', 'eagle',
  'sparrow', 'pigeon', 'parrot', 'peacock', 'ostrich', 'pelican',
]);

// How many points each letter is worth when it lands in a banked word.
// Common letters are cheap; rare letters pay off, so a word with a Z or Q
// in it is worth chasing. A wild tile is worth 5, whatever it stands for.
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
  M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8,
  Y: 4, Z: 10,
};
export const WILD_VALUE = 5;

// How often each letter rains down: everyday letters fall often, rare ones
// seldom, so the tray usually holds makings of a word and sometimes a gem.
export const LETTER_BAG = [
  ['E', 12], ['A', 9], ['I', 9], ['O', 8], ['N', 6], ['R', 6], ['T', 6],
  ['L', 4], ['S', 4], ['U', 4], ['D', 4], ['G', 3], ['B', 2], ['C', 2],
  ['M', 2], ['P', 2], ['F', 2], ['H', 2], ['V', 2], ['W', 2], ['Y', 2],
  ['K', 1], ['J', 1], ['X', 1], ['Q', 1], ['Z', 1],
];

import { intBelow } from './random.js';

/** The wild tile's face. It can stand for any letter when a word is checked. */
export const WILD = '★';

/** A banked word needs at least this many letters. */
export const WORD_MIN = 3;

// The list as an array, so the rain can deal a whole word at a time.
const WORD_LIST = [...WORDS];

/**
 * A random word from the list, 3 to 5 letters, as an array of capital
 * letters: the rain deals words letter by letter, so the player usually
 * has a word to chase instead of a random jumble.
 */
export function randomWord(rng, minLen = 3, maxLen = 5) {
  for (let tries = 0; tries < 50; tries += 1) {
    const word = WORD_LIST[intBelow(rng, WORD_LIST.length)];
    if (word.length >= minLen && word.length <= maxLen) return word.toUpperCase().split('');
  }
  return ['C', 'A', 'T'];
}

/**
 * Find the best word the tray can spell, reading its letters left to right
 * (other letters may sit between them), and say which tray slots it uses:
 * { word, indices, points }. A wild tile may stand for any single letter.
 * Banking takes only that word's letters out of the tray, so stray letters
 * can wait for their own word. Returns null when the tray spells nothing.
 * The longest word wins; ties go to the higher-scoring one.
 */
export function findWordInTray(letters) {
  let best = null;
  for (const candidate of WORD_LIST) {
    if (candidate.length < WORD_MIN || candidate.length > letters.length) continue;
    const indices = matchSubsequence(letters, candidate.toUpperCase().split(''));
    if (indices === null) continue;
    const points = wordPoints(indices.map((i) => letters[i]), candidate);
    if (
      best === null ||
      candidate.length > best.word.length ||
      (candidate.length === best.word.length && points > best.points)
    ) {
      best = { word: candidate, indices, points };
    }
  }
  return best;
}

/** The tray slots that spell `wordLetters` in order (a wild fits any slot), or null. */
function matchSubsequence(letters, wordLetters) {
  const used = [];
  let at = 0;
  for (const want of wordLetters) {
    let found = -1;
    for (let i = at; i < letters.length; i += 1) {
      if (letters[i] === want || letters[i] === WILD) {
        found = i;
        break;
      }
    }
    if (found === -1) return null;
    used.push(found);
    at = found + 1;
  }
  return used;
}

/** Points for banking `letters` as `word`: letter values times word length. */
export function wordPoints(letters, word) {
  let sum = 0;
  for (const letter of letters) {
    sum += letter === WILD ? WILD_VALUE : LETTER_VALUES[letter] ?? 1;
  }
  return sum * Math.max(WORD_MIN, word.length);
}
