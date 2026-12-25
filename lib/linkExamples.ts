// Example links for the guided Linking game: one short, strange sentence that
// joins each word to the one before it, so beginners can see what a "link"
// looks like before making their own.

// Words that need a few extra words to read naturally in a sentence
// ("a golf" → "a golf ball", "a salt" → "a pile of salt")
const PHRASES: Record<string, string> = {
  bacon: 'a strip of bacon',
  bowling: 'a bowling ball',
  boxing: 'a boxing glove',
  butter: 'a block of butter',
  candy: 'a bag of candy',
  cheese: 'a wheel of cheese',
  chocolate: 'a bar of chocolate',
  corn: 'a cob of corn',
  dice: 'a pair of dice',
  fire: 'a roaring fire',
  garlic: 'a bulb of garlic',
  golf: 'a golf ball',
  hockey: 'a hockey stick',
  honey: 'a jar of honey',
  ketchup: 'a bottle of ketchup',
  lightning: 'a bolt of lightning',
  moon: 'the moon',
  palm: 'a palm tree',
  pliers: 'a pair of pliers',
  police: 'a police officer',
  popcorn: 'a bucket of popcorn',
  salt: 'a pile of salt',
  sand: 'a heap of sand',
  scissors: 'a pair of scissors',
  soup: 'a bowl of soup',
  spaghetti: 'a plate of spaghetti',
  sun: 'the sun',
  sushi: 'a plate of sushi',
  tennis: 'a tennis ball',
};

// "an" is about the sound, not the letter
const AN_EXCEPTIONS = new Set(['hourglass', 'honest', 'hour']);
const A_EXCEPTIONS = new Set(['unicorn', 'uniform', 'unicycle', 'ukulele', 'one']);

export function withArticle(word: string): string {
  if (PHRASES[word]) return PHRASES[word];
  const an = AN_EXCEPTIONS.has(word) || (/^[aeiou]/.test(word) && !A_EXCEPTIONS.has(word));
  return `${an ? 'an' : 'a'} ${word}`;
}

// The same thing, mentioned a second time ("a car" → "the car")
function definite(word: string): string {
  return withArticle(word).replace(/^(a|an) /, 'the ');
}

export interface LinkPart {
  text: string;
  // The part that names one of the words to remember
  highlight?: boolean;
}

// {A} is the previous word, {B} the new one. Each sentence is something you
// can picture: movement, size and a bit of absurdity make it stick.
const TEMPLATES = [
  '{A} crashes straight into {B}.',
  '{B} bursts out of {A}.',
  '{A} is riding {B} like a horse.',
  '{A} is wearing {B} as a hat.',
  '{B} swallows {A} in one gulp.',
  '{A} sneezes, and {B} shoots out.',
  '{A} and {B} are dancing together.',
  '{B} is painting a huge picture of {A}.',
  '{A} gets stuck inside {B}.',
  '{B} chases {A} down the street.',
];

export const TEMPLATE_COUNT = TEMPLATES.length;

function fill(template: string, values: Record<string, string>): LinkPart[] {
  const parts: LinkPart[] = [];
  for (const piece of template.split(/(\{[AB]\})/)) {
    if (!piece) continue;
    const key = piece.match(/^\{([AB])\}$/)?.[1];
    parts.push(key ? { text: values[key], highlight: true } : { text: piece });
  }
  // Capitalize the start of the sentence
  parts[0] = { ...parts[0], text: parts[0].text.charAt(0).toUpperCase() + parts[0].text.slice(1) };
  return parts;
}

// The opening image for the first word, before there's anything to link to
export function firstWordExample(word: string): LinkPart[] {
  return fill('Picture {A}, huge and bright, right in front of you.', { A: withArticle(word) });
}

// The link between the previous word and the new one. The previous word was
// already pictured, so it's "the ..."; the new one is "a ...".
// `variant` picks the sentence shape; vary it so a round doesn't repeat itself.
export function linkExample(previous: string, next: string, variant: number): LinkPart[] {
  const template = TEMPLATES[((variant % TEMPLATES.length) + TEMPLATES.length) % TEMPLATES.length];
  return fill(template, { A: definite(previous), B: withArticle(next) });
}

export function partsToText(parts: LinkPart[]): string {
  return parts.map((p) => p.text).join('');
}
