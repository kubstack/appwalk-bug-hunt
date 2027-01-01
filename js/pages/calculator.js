import { html } from '../lib/html.js';
import { link, showPage } from '../lib/layout.js';
import {
  CHECK_IN_FEE,
  GROUP_DISCOUNT,
  GROUP_SIZE,
  MAX_PLANTS,
  MISTING_RATE,
  ROOMS,
  findRoom,
  formatPrice,
} from '../lib/prices.js';

const MAX_NIGHTS = 90;

showPage(
  'Price calculator',
  html`
    <h1>What will it cost?</h1>
    <p class="lead">Change anything below, and the bill follows.</p>
    <div class="split">
      <form id="stay">
        <p class="problem" id="problem" role="alert" hidden></p>
        <label>Room
          <select name="room">${ROOMS.map(({ id, name, rate }) => html`<option value="${id}">${name}, ${formatPrice(rate)} a night</option>`)}</select>
        </label>
        <label>Plants <input name="plants" type="number" min="1" max="${MAX_PLANTS}" value="1" /></label>
        <label>Nights <input name="nights" type="number" min="1" max="${MAX_NIGHTS}" value="7" /></label>
        <label class="tick"><input name="misting" type="checkbox" /> Daily misting</label>
      </form>
      <section class="bill" aria-labelledby="bill-title">
        <h2 id="bill-title">Your bill</h2>
        <dl id="bill" aria-live="polite"></dl>
        <p class="small">How we count is in the <a href="${link('rules/')}">house rules</a>.</p>
      </section>
    </div>
  `,
);

const form = document.querySelector('#stay');

function line(label, amount) {
  return html`<div><dt>${label}</dt><dd>${formatPrice(amount)}</dd></div>`;
}

function showBill() {
  const problem = document.querySelector('#problem');
  const bill = document.querySelector('#bill');
  problem.hidden = form.checkValidity();
  problem.textContent = problem.hidden ? '' : `We take 1 to ${MAX_PLANTS} plants for 1 to ${MAX_NIGHTS} nights.`;
  bill.innerHTML = '';
  if (!problem.hidden) return;

  const room = findRoom(form.elements.room.value);
  const plants = parseInt(form.elements.plants.value, 10);
  const nights = parseInt(form.elements.nights.value, 10);

  const roomPrice = room.rate * plants * nights;
  const checkIn = CHECK_IN_FEE * plants;
  const misting = form.elements.misting.checked ? MISTING_RATE * plants * (nights + 1) : 0;
  const isGroup = plants >= GROUP_SIZE;
  const subtotal = roomPrice + checkIn + misting;
  const total = isGroup ? subtotal * (1 - GROUP_DISCOUNT) : subtotal;

  bill.innerHTML = html`
    ${line(room.name, roomPrice)}
    ${line('Check-in', checkIn)}
    ${misting !== 0 && line('Daily misting', misting)}
    ${isGroup && line('Group discount, 10% off the room', -roomPrice * GROUP_DISCOUNT)}
    <div class="total"><dt>Total</dt><dd>${formatPrice(total)}</dd></div>
  `;
}

form.addEventListener('input', showBill);
form.addEventListener('submit', (event) => event.preventDefault());
showBill();
