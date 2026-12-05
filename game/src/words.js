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
  'evening', 'night', 'today', 'friend', 'family',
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
  'journey', 'voyage', 'pirate', 'sailor',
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
  // More 3-letter words: the tray is a jumble of caught letters, and a
  // fuller short-word list is what turns catches into banked words.
  'ale', 'all', 'and', 'any', 'are', 'arm', 'art', 'ash',
  'ask', 'ate', 'bad', 'bar', 'bay', 'bet', 'bid', 'bit',
  'bow', 'but', 'buy', 'can', 'cap', 'cry', 'cut', 'dad',
  'day', 'den', 'did', 'die', 'dig', 'dim', 'dip', 'dot',
  'dry', 'due', 'ear', 'eat', 'eel', 'elf', 'elk', 'elm',
  'end', 'era', 'eve', 'eye', 'fan', 'far', 'fat', 'fee',
  'few', 'fig', 'fin', 'fit', 'fix', 'fog', 'for', 'gap',
  'gas', 'gem', 'get', 'god', 'got', 'gun', 'gut', 'guy',
  'ham', 'has', 'hay', 'her', 'hey', 'hid', 'him', 'hip',
  'his', 'hit', 'hog', 'hop', 'hot', 'how', 'hub', 'hue',
  'hug', 'hut', 'ill', 'ink', 'inn', 'ion', 'its', 'jar',
  'jaw', 'jet', 'job', 'jug', 'kid', 'kin', 'kit', 'lab',
  'lad', 'lag', 'lap', 'law', 'lay', 'led', 'let', 'lid',
  'lie', 'lip', 'lit', 'log', 'lot', 'low', 'mad', 'man',
  'mat', 'may', 'men', 'met', 'mix', 'mom', 'mud', 'mug',
  'nap', 'nil', 'nod', 'nor', 'not', 'now', 'oak', 'oar',
  'odd', 'off', 'one', 'opt', 'orb', 'our', 'out', 'own',
  'pad', 'pal', 'pan', 'pat', 'pay', 'pea', 'per', 'pet',
  'pin', 'pit', 'pop', 'pot', 'pry', 'pub', 'put', 'rag',
  'ram', 'ran', 'raw', 'ray', 'rib', 'rid', 'rig', 'rim',
  'rip', 'rob', 'rod', 'rot', 'rub', 'rug', 'sad', 'sap',
  'sat', 'saw', 'say', 'see', 'set', 'sew', 'she', 'shy',
  'sip', 'sir', 'sit', 'six', 'ski', 'sob', 'son', 'sow',
  'soy', 'spa', 'spy', 'sub', 'tab', 'tag', 'tan', 'tap',
  'tar', 'ten', 'the', 'tie', 'tin', 'tip', 'toe', 'ton',
  'tot', 'tow', 'try', 'tub', 'tug', 'two', 'use', 'van',
  'via', 'vow', 'war', 'was', 'wax', 'way', 'wed', 'wet',
  'who', 'why', 'win', 'wit', 'woe', 'won', 'yak', 'yam',
  'yap', 'yaw', 'yea', 'yes', 'yet', 'you', 'zoo',
  // More 4-letter words
  'able', 'acid', 'aged', 'also', 'area', 'army', 'away', 'back',
  'band', 'bank', 'bare', 'bark', 'barn', 'base', 'bass', 'bath',
  'beak', 'beam', 'beat', 'beef', 'been', 'beer', 'belt', 'bend',
  'bent', 'beta', 'bike', 'bill', 'bind', 'bite', 'blew', 'blow',
  'boar', 'body', 'boil', 'bold', 'bolt', 'bomb', 'bond', 'bone',
  'boot', 'bore', 'born', 'boss', 'both', 'bowl', 'bulk', 'bull',
  'bump', 'burn', 'bush', 'busy', 'cage', 'call', 'camp', 'cane',
  'cape', 'card', 'care', 'cart', 'case', 'cash', 'cast', 'cave',
  'cell', 'chap', 'char', 'chat', 'chef', 'chew', 'chin', 'chip',
  'chop', 'cite', 'clad', 'clam', 'clan', 'clap', 'claw', 'clay',
  'clip', 'club', 'clue', 'coal', 'code', 'coil', 'coin', 'colt',
  'comb', 'come', 'cone', 'cool', 'cope', 'copy', 'cord', 'core',
  'cork', 'cost', 'cozy', 'crab', 'crew', 'crib', 'crop', 'crow',
  'cube', 'cue', 'cult', 'cure', 'curl', 'cute', 'damp', 'dare',
  'dart', 'dash', 'data', 'date', 'dawn', 'dead', 'deal', 'dear',
  'debt', 'deck', 'deed', 'deep', 'deer', 'demo', 'dent', 'deny',
  'desk', 'dial', 'dice', 'died', 'diet', 'dime', 'dine', 'dirt',
  'dish', 'dock', 'does', 'doll', 'done', 'doom', 'dose', 'down',
  'drag', 'drew', 'drip', 'drop', 'duck', 'dude', 'dull', 'dump',
  'dust', 'duty', 'each', 'earn', 'ease', 'east', 'easy', 'echo',
  'edge', 'edit', 'else', 'emit', 'even', 'exam', 'exit', 'face',
  'fact', 'fade', 'fail', 'fair', 'fall', 'fame', 'farm', 'fate',
  'fear', 'feed', 'feet', 'fell', 'felt', 'file', 'fill', 'film',
  'fine', 'firm', 'flag', 'flat', 'flee', 'flow', 'fold', 'folk',
  'fond', 'food',
  // More everyday words (added for variety and for the target word): 5 letters
  'about', 'above', 'again', 'agent', 'agree', 'ahead', 'alarm', 'alert',
  'alike', 'alive', 'allow', 'alone', 'along', 'aloud', 'amaze', 'amber',
  'among', 'angel', 'anger', 'angle', 'angry', 'animal', 'ankle', 'answer',
  'apart', 'apply', 'apron', 'arise', 'armed', 'armor', 'aroma', 'arrow',
  'aside', 'asleep', 'asset', 'atlas', 'audio', 'audit', 'avoid', 'awake',
  'award', 'aware', 'awful', 'bacon', 'badge', 'bagel', 'banjo', 'barge',
  'basin', 'basis', 'batch', 'baton', 'beard', 'beast', 'begin', 'being',
  'belly', 'below', 'bench', 'berry', 'birth', 'bison', 'blade', 'blame',
  'blank', 'blast', 'blaze', 'bleak', 'blend', 'bless', 'blind', 'bliss',
  'blitz', 'block', 'blood', 'bloom', 'blown', 'bluff', 'blunt', 'board',
  'bonus', 'boost', 'booth', 'border', 'borrow', 'bound', 'brain', 'brand',
  'break', 'breed', 'breeze', 'brick', 'bride', 'brief', 'brisk', 'broad',
  'broke', 'brook', 'broom', 'brush', 'bubble', 'bucket', 'buddy', 'budget',
  'bulky', 'bunch', 'bunny', 'burden', 'burst', 'bury', 'buyer',
  // 6 letters
  'cactus', 'canary', 'cancel', 'cancer', 'canvas', 'carbon', 'career',
  'casual', 'cattle', 'census', 'center', 'chance', 'change', 'charge',
  'choice', 'choose', 'chorus', 'chosen', 'chrome', 'circle', 'clever',
  'client', 'clinic', 'colony', 'column', 'combat', 'comedy', 'common',
  'corner', 'county', 'couple', 'coupon', 'course', 'cousin', 'create',
  'credit', 'crisis', 'critic', 'custom', 'damage', 'danger', 'debate',
  'decade', 'decide', 'defeat', 'defend', 'define', 'degree', 'delete',
  'demand', 'depart', 'depend', 'deputy', 'derive', 'design', 'desire',
  'detail', 'detect', 'device', 'devote', 'differ', 'dinner', 'direct',
  'discuss', 'disease', 'dismiss', 'display', 'divide', 'divine', 'dollar',
  'domain', 'donate', 'double', 'dynamic',
  // 7 letters
  'capable', 'capital', 'capture', 'careful', 'century', 'certain',
  'channel', 'chapter', 'charity', 'chicken', 'citizen', 'classic',
  'climate', 'collect', 'college', 'comfort', 'command', 'comment',
  'company', 'compare',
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

import { TARGET } from './config.js';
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
 * A target word for the level's bonus chase: 5 to 6 letters, never the
 * word just banked (`avoid`, lower case). The rain feeds its letters to
 * the player, so it is a goal to hunt, not a lottery ticket.
 */
export function randomTargetWord(rng, avoid = '') {
  for (let tries = 0; tries < 80; tries += 1) {
    const word = WORD_LIST[intBelow(rng, WORD_LIST.length)];
    if (word.length >= TARGET.minLen && word.length <= TARGET.maxLen && word !== avoid) {
      return word.toUpperCase().split('');
    }
  }
  return ['G', 'A', 'R', 'D', 'E', 'N'];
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
  return bestWord(letters, null);
}

/** The best word the tray spells without using the slots in `avoid`. */
export function findWordAvoiding(letters, avoid) {
  return bestWord(letters, avoid);
}

function bestWord(letters, avoid) {
  let best = null;
  for (const candidate of WORD_LIST) {
    if (candidate.length < WORD_MIN || candidate.length > letters.length) continue;
    const indices = matchSubsequence(letters, candidate.toUpperCase().split(''), avoid);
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

/** The tray slots that spell `wordLetters` in order (a wild fits any slot),
 * skipping the slots in `avoid`. Returns null when it cannot be spelled. */
function matchSubsequence(letters, wordLetters, avoid = null) {
  const used = [];
  let at = 0;
  for (const want of wordLetters) {
    let found = -1;
    for (let i = at; i < letters.length; i += 1) {
      if (avoid !== null && avoid.includes(i)) continue;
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

/** The tray slots holding letters of the target word, matched by count
 * (order does not matter: the target is a set of letters to collect).
 * A wild tile counts as whichever target letter is still missing. */
export function targetLettersInTray(letters, targetWord) {
  const need = {};
  for (const ch of targetWord.toUpperCase()) need[ch] = (need[ch] ?? 0) + 1;
  const indices = [];
  for (let i = 0; i < letters.length; i += 1) {
    const letter = letters[i];
    if (letter === WILD) {
      const missing = Object.keys(need).find((ch) => need[ch] > 0);
      if (missing === undefined) continue;
      need[missing] -= 1;
      indices.push(i);
    } else if ((need[letter] ?? 0) > 0) {
      need[letter] -= 1;
      indices.push(i);
    }
  }
  return indices;
}

/** Points for banking `letters` as `word`: letter values times word length. */
export function wordPoints(letters, word) {
  let sum = 0;
  for (const letter of letters) {
    sum += letter === WILD ? WILD_VALUE : LETTER_VALUES[letter] ?? 1;
  }
  return sum * Math.max(WORD_MIN, word.length);
}
