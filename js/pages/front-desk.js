import { formatDay } from '../lib/dates.js';
import { html } from '../lib/html.js';
import { link, showPage } from '../lib/layout.js';
import { findRoom } from '../lib/prices.js';
import { plural } from '../lib/stay-view.js';
import { PLACES, findStay, listStays } from '../lib/store.js';

const stays = listStays();
const cancelled = findStay(new URLSearchParams(location.search).get('cancelled'));
const booked = stays.filter((stay) => stay.status === 'booked');

showPage(
  'Front desk',
  html`
    ${cancelled?.status === 'cancelled' && html`<p class="notice" role="status">Stay ${cancelled.id} is cancelled. Goodbye, ${cancelled.plant}.</p>`}
    <h1>Front desk</h1>
    <p class="lead">Book a stay or look into the guest book. You need no account here.</p>
    <p class="actions"><a class="button" href="${link('front-desk/book/')}">Book a stay</a></p>
    <section>
      <h2>Guest book</h2>
      <p>Places taken: <strong>${stays.length} of ${PLACES}</strong></p>
      <form id="search" role="search">
        <label>Find a plant <input name="name" type="search" autocomplete="off" placeholder="Name of the plant" /></label>
      </form>
      <p id="count" role="status"></p>
      <ul class="guests" id="guests"></ul>
    </section>
  `,
);

const search = document.querySelector('#search');

function guestRow(stay) {
  return html`<li>
    <a href="${link(`front-desk/stay/?id=${stay.id}`)}">${stay.plant}</a>
    <span>Stay ${stay.id}</span>
    <span>${findRoom(stay.room).name}</span>
    <span>${formatDay(stay.arrival)} to ${formatDay(stay.departure)}</span>
  </li>`;
}

function showGuests() {
  const wanted = search.elements.name.value.trim().toLowerCase();
  const found = booked.filter((stay) => stay.plant.toLowerCase().startsWith(wanted));
  document.querySelector('#count').textContent = found.length
    ? `Showing ${found.length} of ${plural(stays.length, 'booked stay')}`
    : 'No plant of that name is booked.';
  document.querySelector('#guests').innerHTML = html`${found.map(guestRow)}`;
}

search.addEventListener('input', showGuests);
search.addEventListener('submit', (event) => event.preventDefault());
showGuests();
