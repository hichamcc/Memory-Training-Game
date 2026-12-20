// Words for the list games (Linking, Memory Palace, Peg System).
//
// Every word is a concrete thing that's quick to picture and easy to spell.
// Left out on purpose: the peg images (bun, shoe, tree, door, hive, sticks,
// heaven, skate, wine, hen) and the memory palace rooms, so a word never
// clashes with the place it gets attached to.

const WORDS_BY_THEME: Record<string, string[]> = {
  animals: [
    'alligator', 'bat', 'bear', 'beaver', 'butterfly', 'camel', 'cat', 'cheetah', 'chicken', 'cow',
    'crab', 'crocodile', 'crow', 'deer', 'dinosaur', 'dog', 'dolphin', 'donkey', 'dragon', 'duck',
    'eagle', 'elephant', 'flamingo', 'fox', 'frog', 'giraffe', 'goat', 'gorilla', 'hamster', 'hedgehog',
    'hippo', 'horse', 'jellyfish', 'kangaroo', 'koala', 'ladybug', 'lion', 'lizard', 'lobster', 'monkey',
    'moose', 'mosquito', 'octopus', 'ostrich', 'owl', 'panda', 'parrot', 'peacock', 'penguin', 'pig',
    'rabbit', 'raccoon', 'rhino', 'rooster', 'scorpion', 'seal', 'shark', 'sheep', 'snail', 'snake',
    'spider', 'squid', 'squirrel', 'starfish', 'swan', 'tiger', 'turkey', 'turtle', 'unicorn', 'whale',
    'wolf', 'worm', 'zebra',
  ],
  food: [
    'apple', 'avocado', 'bacon', 'banana', 'burrito', 'butter', 'cake', 'candy', 'carrot', 'cheese',
    'cherry', 'chocolate', 'coconut', 'cookie', 'corn', 'croissant', 'cucumber', 'cupcake', 'donut', 'egg',
    'garlic', 'grape', 'honey', 'hotdog', 'jelly', 'ketchup', 'lemon', 'lollipop', 'mango', 'melon',
    'muffin', 'mushroom', 'noodle', 'olive', 'onion', 'orange', 'pancake', 'peach', 'peanut', 'pear',
    'pepper', 'pickle', 'pie', 'pineapple', 'pizza', 'popcorn', 'potato', 'pretzel', 'pumpkin', 'salt',
    'sandwich', 'sausage', 'soup', 'spaghetti', 'strawberry', 'sushi', 'taco', 'tomato', 'waffle', 'watermelon',
  ],
  objects: [
    'anchor', 'arrow', 'axe', 'backpack', 'balloon', 'bandage', 'barrel', 'basket', 'battery', 'bell',
    'belt', 'bone', 'boot', 'bottle', 'bracelet', 'brick', 'broom', 'brush', 'bucket', 'button',
    'camera', 'candle', 'cannon', 'chain', 'clock', 'coin', 'comb', 'compass', 'crown', 'cup',
    'diamond', 'dice', 'envelope', 'feather', 'flag', 'flashlight', 'fork', 'glove', 'hammer', 'helmet',
    'hourglass', 'jacket', 'kettle', 'key', 'ladder', 'lamp', 'lantern', 'lock', 'magnet', 'map',
    'mask', 'medal', 'microphone', 'mirror', 'necklace', 'needle', 'net', 'newspaper', 'notebook', 'paintbrush',
    'pan', 'parachute', 'pencil', 'pillow', 'pliers', 'puzzle', 'radio', 'ring', 'robot', 'rope',
    'ruler', 'saw', 'scarf', 'scissors', 'shovel', 'soap', 'sock', 'spoon', 'sponge', 'stamp',
    'sword', 'telescope', 'tent', 'toothbrush', 'towel', 'trophy', 'trumpet', 'umbrella', 'vase', 'wallet',
    'whistle', 'wrench',
  ],
  vehicles: [
    'airplane', 'ambulance', 'bicycle', 'boat', 'bulldozer', 'bus', 'canoe', 'car', 'helicopter', 'kayak',
    'motorcycle', 'rocket', 'sailboat', 'scooter', 'sled', 'submarine', 'taxi', 'tractor', 'train', 'truck',
    'wagon', 'yacht',
  ],
  nature: [
    'avalanche', 'beach', 'cactus', 'cave', 'cloud', 'comet', 'desert', 'feather', 'fire', 'flower',
    'forest', 'glacier', 'iceberg', 'island', 'jungle', 'lake', 'leaf', 'lightning', 'moon', 'mountain',
    'mushroom', 'ocean', 'palm', 'planet', 'rainbow', 'river', 'rock', 'rose', 'sand', 'snowman',
    'storm', 'sun', 'sunflower', 'tornado', 'volcano', 'waterfall', 'wave',
  ],
  music: ['accordion', 'banjo', 'drum', 'flute', 'guitar', 'harp', 'piano', 'saxophone', 'trumpet', 'violin', 'xylophone'],
  people: [
    'astronaut', 'baby', 'chef', 'clown', 'cowboy', 'detective', 'doctor', 'farmer', 'firefighter', 'ghost',
    'giant', 'king', 'knight', 'magician', 'mermaid', 'ninja', 'nurse', 'pilot', 'pirate', 'police',
    'princess', 'queen', 'scientist', 'skeleton', 'vampire', 'witch', 'wizard', 'zombie',
  ],
  places: [
    'airport', 'bridge', 'castle', 'church', 'circus', 'factory', 'farm', 'hospital', 'igloo', 'library',
    'lighthouse', 'museum', 'pyramid', 'school', 'stadium', 'temple', 'tower', 'windmill', 'zoo',
  ],
  sport: ['ball', 'bat', 'bowling', 'boxing', 'dart', 'frisbee', 'golf', 'hockey', 'kite', 'racket', 'ski', 'surfboard', 'tennis', 'yoyo'],
};

export const WORD_POOL: string[] = [...new Set(Object.values(WORDS_BY_THEME).flat())];

const RECENT_KEY = 'memory-game-recent-words';
// Words from about the last 10 games are held back, so new games feel new
const RECENT_LIMIT = 100;

function readRecent(): string[] {
  try {
    const stored = JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function rememberWords(words: string[]) {
  try {
    const recent = [...readRecent().filter((w) => !words.includes(w)), ...words].slice(-RECENT_LIMIT);
    localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
  } catch {
    // Storage blocked: words can repeat sooner, nothing else breaks
  }
}

/**
 * `count` different words for a game. Words seen in recent games are skipped
 * while enough others are left; `exclude` keeps out words that would clash
 * with the game itself (such as its peg images).
 */
export function pickWords(count: number, exclude: string[] = []): string[] {
  const banned = new Set(exclude.map((w) => w.toLowerCase()));
  const allowed = WORD_POOL.filter((w) => !banned.has(w));
  const recent = new Set(readRecent());
  const fresh = allowed.filter((w) => !recent.has(w));
  const pool = fresh.length >= count ? fresh : allowed;

  const picked: string[] = [];
  const remaining = [...pool];
  while (picked.length < count && remaining.length > 0) {
    picked.push(...remaining.splice(Math.floor(Math.random() * remaining.length), 1));
  }
  rememberWords(picked);
  return picked;
}
