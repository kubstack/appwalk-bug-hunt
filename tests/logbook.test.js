import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';
import { cardFile, decodeCard, encodeCard } from '../js/lib/cards.js';
import { resultText } from '../js/lib/result.js';

const CARDS = new URL('../logbook/cards/', import.meta.url);
const { floors, cards } = JSON.parse(await readFile(new URL('index.json', CARDS), 'utf8'));

test('a card survives encoding', () => {
  const card = { hints: ['Náhoda?', '…'], solution: '$NaN' };
  assert.deepEqual(decodeCard(encodeCard(card)), card);
});

test('every bug has a complete card, and every card a bug', async () => {
  for (const [index, { number, floor }] of cards.entries()) {
    assert.equal(number, index + 1);
    assert.ok(floors.includes(floor));
    const card = decodeCard(await readFile(new URL(cardFile(number), CARDS), 'utf8'));
    assert.equal(card.hints.length, 2);
    assert.ok(card.solution);
  }
  const files = (await readdir(CARDS)).filter((file) => /^\d+\.txt$/.test(file));
  assert.equal(files.length, cards.length);
});

test('the README tells the right number of bugs', async () => {
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
  assert.ok(readme.includes(`${cards.length} hidden bugs`));
  for (const floor of floors) {
    const count = cards.filter((card) => card.floor === floor).length;
    assert.match(readme, new RegExp(`\\| ${floor} \\|.*\\| ${count} \\|`));
  }
});

test('the result counts only the floors played', () => {
  const text = resultText({
    floors: ['A'],
    cards: [{ number: 1, floor: 'A' }, { number: 2, floor: 'A' }, { number: 3, floor: 'B' }],
    caught: [1],
    hints: 2,
    alarms: 0,
    extra: 1,
    model: 'm',
    way: 'ChatGPT',
    personas: '',
    version: '1.0.0',
  });
  assert.equal(
    text,
    'Appwalk Bug Hunt: 1 of 2 bugs\nA 1/2\nFalse alarms: 0, hints used: 2, bonus bugs: 1\nModel: m (ChatGPT)\nPersonas: ?\nAppwalk: 1.0.0',
  );
});
