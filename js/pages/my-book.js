import { problemWith } from '../lib/booking.js';
import { addDays, today } from '../lib/dates.js';
import { requireGuest } from '../lib/guest.js';
import { html } from '../lib/html.js';
import { announce, link, showPage } from '../lib/layout.js';
import { MAX_PLANTS, ROOMS, formatPrice } from '../lib/prices.js';

function showForm() {
  showPage(
    'Book another stay',
    html`
      <h1>Book another stay</h1>
      <form id="details" action="${link('upstairs/booked/')}" novalidate>
        <p class="problem" id="problem" role="alert" tabindex="-1" hidden></p>
        <label>Name of the plant <input name="plant" autocomplete="off" required /></label>
        <label>Species <span class="hint">if you know it</span> <input name="species" autocomplete="off" /></label>
        <label>How many plants <input name="plants" type="number" min="1" max="${MAX_PLANTS}" value="1" /></label>
        <label>Room
          <select name="room">${ROOMS.map(({ id, name, rate }) => html`<option value="${id}">${name}, ${formatPrice(rate)} a night</option>`)}</select>
        </label>
        <div class="pair">
          <label>Arrival <input name="arrival" type="date" value="${addDays(today(), 7)}" /></label>
          <label>Departure <input name="departure" type="date" value="${addDays(today(), 14)}" /></label>
        </div>
        <p><button class="button">Book this stay</button></p>
      </form>
      <p><a href="${link('upstairs/')}">Back to my plants</a></p>
    `,
  );
  const form = document.querySelector('#details');
  form.addEventListener('submit', (event) => {
    const details = Object.fromEntries(new FormData(form));
    const problem = problemWith({ ...details, plants: Number(details.plants) });
    if (!problem) return;
    event.preventDefault();
    announce(document.querySelector('#problem'), problem);
  });
}

if (requireGuest()) showForm();
