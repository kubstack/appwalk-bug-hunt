import { cardFile, decodeCard } from '../lib/cards.js';
import { html } from '../lib/html.js';
import { resultText } from '../lib/result.js';
import { resetHotel } from '../lib/store.js';

const OPENED_KEY = 'appwalk-bug-hunt-hints';
const CARDS = new URL('../../logbook/cards/', import.meta.url);

const find = (selector) => document.querySelector(selector);

async function load(file) {
  const response = await fetch(new URL(file, CARDS));
  if (!response.ok) throw new Error(`The card ${file} could not be loaded.`);
  return response.text();
}

const { floors, cards } = JSON.parse(await load('index.json'));

/** How many clues of each bug are open: { "7": 2 }. */
let opened = JSON.parse(localStorage.getItem(OPENED_KEY) ?? '{}');

function cluesOf({ hints, solution }) {
  return [...hints.map((text, index) => ({ label: `Hint ${index + 1}`, text })), { label: 'Solution', text: solution }];
}

const CLUE_LABELS = cluesOf({ hints: ['', ''], solution: '' }).map(({ label }) => label);

async function showClue({ number }) {
  const count = opened[number] ?? 0;
  const clues = count > 0 ? cluesOf(decodeCard(await load(cardFile(number)))).slice(0, count) : [];
  const next = CLUE_LABELS[count];
  find(`#clue-${number}`).innerHTML = html`
    <h4>Bug ${number}</h4>
    ${clues.map(({ label, text }) => html`<p class="open"><strong>${label}:</strong> ${text}</p>`)}
    ${next && html`<button class="button quiet" data-number="${number}" aria-label="${next} for bug ${number}">${next}</button>`}
  `;
}

async function showClues() {
  find('#hints').innerHTML = html`${floors.map(
    (floor) => html`<h3>${floor}</h3>
      ${cards.filter((card) => card.floor === floor).map(({ number }) => html`<div class="clue" id="clue-${number}" aria-live="polite"></div>`)}`,
  )}`;
  await Promise.all(cards.map(showClue));
}

async function openNextClue({ target }) {
  const number = Number(target.closest('button')?.dataset.number);
  if (!number) return;
  opened[number] = (opened[number] ?? 0) + 1;
  localStorage.setItem(OPENED_KEY, JSON.stringify(opened));
  await showClue({ number });
  find(`#clue-${number} button`)?.focus();
}

const catchForm = find('#catch');

function playedFloors() {
  return [...document.querySelectorAll('#floors input:checked')].map(({ value }) => value);
}

function showResult() {
  const { alarms, extra, model, way, personas, version } = catchForm.elements;
  const played = playedFloors();
  find('#result').textContent = resultText({
    floors: played,
    cards,
    caught: [...catchForm.querySelectorAll('#caught input:checked')].map(({ value }) => Number(value)),
    hints: cards
      .filter(({ floor }) => played.includes(floor))
      .reduce((sum, { number }) => sum + (opened[number] ?? 0), 0),
    alarms: alarms.value || 0,
    extra: Number(extra.value),
    model: model.value.trim(),
    way: way.value,
    personas: personas.value.trim(),
    version: version.value.trim(),
  });
}

async function showSolutions(event) {
  event.preventDefault();
  const played = playedFloors();
  const shown = cards.filter(({ floor }) => played.includes(floor));
  const solutions = await Promise.all(shown.map(async ({ number }) => decodeCard(await load(cardFile(number))).solution));
  find('#caught').innerHTML = html`${shown.map(
    ({ number }, index) => html`<label class="caught"><input type="checkbox" value="${number}" /><span><strong>Bug ${number}.</strong> ${solutions[index]}</span></label>`,
  )}`;
  const notBugs = decodeCard(await load('not-bugs.txt'));
  find('#not-bugs').innerHTML = html`${notBugs.map((text) => html`<li>${text}</li>`)}`;
  catchForm.hidden = played.length === 0;
  showResult();
}

async function copyResult() {
  await navigator.clipboard.writeText(find('#result').textContent);
  find('#copied').textContent = 'Copied.';
}

async function startAgain() {
  resetHotel();
  localStorage.removeItem(OPENED_KEY);
  opened = {};
  await showClues();
  find('#fresh').textContent = 'The hotel is fresh and the hints are closed.';
}

find('#floor-list').innerHTML = html`${floors.map(
  (floor) => html`<label class="tick"><input type="checkbox" value="${floor}" checked /> ${floor}</label>`,
)}`;
find('#hints').addEventListener('click', openNextClue);
find('#floors').addEventListener('submit', showSolutions);
catchForm.addEventListener('input', showResult);
catchForm.addEventListener('submit', (event) => event.preventDefault());
find('#copy').addEventListener('click', copyResult);
find('#reset').addEventListener('click', startAgain);
await showClues();
