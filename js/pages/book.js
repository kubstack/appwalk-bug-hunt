import { problemWith } from '../lib/booking.js';
import { addDays, today } from '../lib/dates.js';
import { html } from '../lib/html.js';
import { announce, link, showPage } from '../lib/layout.js';
import { plantPicture } from '../lib/plants.js';
import { MAX_PLANTS, ROOMS, formatPrice } from '../lib/prices.js';
import { billLines, priceOf, stayFacts } from '../lib/stay-view.js';
import { addStay } from '../lib/store.js';

const PRINTING_MS = 600;

showPage(
  'Book a stay',
  html`
    <h1>Book a stay</h1>
    <form id="details" novalidate>
      <p class="problem" id="problem" role="alert" tabindex="-1" hidden></p>
      <p class="label">Choose a room</p>
      <div class="rooms">
        ${ROOMS.map(
          (room) => html`<div class="room" data-room="${room.id}">
            ${plantPicture(room.plant)}<strong>${room.name}</strong><span>${formatPrice(room.rate)} a night</span>
          </div>`,
        )}
      </div>
      <label>Name of the plant <input name="plant" autocomplete="off" required /></label>
      <label>Species <span class="hint">if you know it</span> <input name="species" autocomplete="off" /></label>
      <label>How many plants <input name="plants" type="number" min="1" max="${MAX_PLANTS}" value="1" /></label>
      <div class="pair">
        <label>Arrival <input name="arrival" type="date" value="${addDays(today(), 7)}" /></label>
        <label>Departure <input name="departure" type="date" value="${addDays(today(), 14)}" /></label>
      </div>
      <label class="tick"><input name="misting" type="checkbox" /> Daily misting</label>
      <p><button class="button">Continue to summary</button></p>
    </form>
    <section id="summary" hidden>
      <h2 tabindex="-1">Is this right?</h2>
      <div class="split">
        <dl class="facts" id="facts"></dl>
        <dl class="bill" id="bill"></dl>
      </div>
      <p class="actions">
        <button class="button" id="confirm">Confirm booking</button>
        <button class="button quiet" id="change">Change details</button>
      </p>
      <p id="progress" role="status"></p>
    </section>
  `,
);

const form = document.querySelector('#details');
const summary = document.querySelector('#summary');
const rooms = [...document.querySelectorAll('.room')];

let chosenRoom = '';
let details;
let bill;

function readDetails() {
  const { plant, species, plants, arrival, departure, misting } = form.elements;
  return {
    plant: plant.value.trim(),
    species: species.value.trim(),
    plants: Number(plants.value),
    room: chosenRoom,
    arrival: arrival.value,
    departure: departure.value,
    misting: misting.checked,
  };
}

function needsNewBill(next) {
  return ['room', 'arrival', 'departure', 'misting'].some((field) => next[field] !== details?.[field]);
}

function showSummary() {
  const next = readDetails();
  const problem = problemWith(next);
  announce(document.querySelector('#problem'), problem);
  if (problem) return;

  if (needsNewBill(next)) bill = priceOf(next);
  details = next;
  document.querySelector('#facts').innerHTML = stayFacts(details);
  document.querySelector('#bill').innerHTML = billLines(bill);
  form.hidden = true;
  summary.hidden = false;
  summary.querySelector('h2').focus();
}

function showDetails() {
  summary.hidden = true;
  form.hidden = false;
  form.elements.plant.focus();
}

function confirmStay() {
  const stay = addStay({ ...details, owner: null });
  document.querySelector('#progress').textContent = 'Printing your card…';
  setTimeout(() => location.assign(link(`front-desk/stay/?id=${stay.id}&new`)), PRINTING_MS);
}

for (const room of rooms) {
  room.addEventListener('click', () => {
    chosenRoom = room.dataset.room;
    for (const other of rooms) other.classList.toggle('chosen', other === room);
  });
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  showSummary();
});
document.querySelector('#change').addEventListener('click', showDetails);
document.querySelector('#confirm').addEventListener('click', confirmStay);
