// Adds a card to the logbook: npm run card -- my-bug.json
// The file holds { "floor": "...", "hints": ["...", "..."], "solution": "..." }.

import { readFile, writeFile } from 'node:fs/promises';
import { cardFile, encodeCard } from '../js/lib/cards.js';

const CARDS = new URL('../logbook/cards/', import.meta.url);
const INDEX = new URL('index.json', CARDS);

const [source] = process.argv.slice(2);
if (!source) {
  console.error('Name the file with your card: npm run card -- my-bug.json');
  process.exit(1);
}

const { floor, hints, solution } = JSON.parse(await readFile(source, 'utf8'));
const index = JSON.parse(await readFile(INDEX, 'utf8'));
if (!index.floors.includes(floor)) throw new Error(`"floor" has to be one of: ${index.floors.join(', ')}.`);
if (hints?.length !== 2 || !hints.every(Boolean) || !solution) throw new Error('A card needs two "hints" and a "solution".');

const number = index.cards.length + 1;
index.cards.push({ number, floor });
await writeFile(new URL(cardFile(number), CARDS), `${encodeCard({ hints, solution })}\n`);
await writeFile(INDEX, `${JSON.stringify(index, null, 2)}\n`);
console.log(`Bug ${number} is in the logbook. Delete ${source} before you commit.`);
