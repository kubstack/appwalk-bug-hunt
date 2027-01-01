import { toCsv } from '../lib/csv.js';
import { formatDay } from '../lib/dates.js';
import { requireGuest } from '../lib/guest.js';
import { html } from '../lib/html.js';
import { link, showPage } from '../lib/layout.js';
import { findRoom } from '../lib/prices.js';
import { plural, priceOf } from '../lib/stay-view.js';
import { listStays } from '../lib/store.js';

const guest = requireGuest();
const pickUpDay = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

function plantCard(stay) {
  return html`<li class="card">
    <h3><a href="${link(`upstairs/stay/?id=${stay.id}`)}">${stay.plant}</a></h3>
    <p>Stay ${stay.id}, ${findRoom(stay.room).name}</p>
    <p>Arrives ${formatDay(stay.arrival)}</p>
    <p>Pick up on <strong>${pickUpDay.format(new Date(stay.departure))}</strong></p>
  </li>`;
}

function download(stays) {
  const csv = toCsv(stays, {
    roomName: (stay) => findRoom(stay.room).name,
    total: (stay) => priceOf(stay).total.toFixed(2),
  });
  const file = document.createElement('a');
  file.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  file.download = 'my-stays.csv';
  file.click();
}

function showPlants() {
  const stays = listStays().filter((stay) => stay.owner === guest.id && stay.status === 'booked');
  showPage(
    'My plants',
    html`
      <h1>Hello, ${guest.name}</h1>
      <p class="lead">${stays.length ? `You have ${plural(stays.length, 'stay')} booked.` : 'You have no stay booked.'}</p>
      <p class="actions">
        <a class="button" href="${link('upstairs/book/')}">Book another stay</a>
        ${stays.length > 0 && html`<button class="button quiet" id="download">Download my stays (CSV)</button>`}
        <a class="button quiet" href="${link('upstairs/sign-in/?out')}">Sign out</a>
      </p>
      <ul class="cards wide">${stays.map(plantCard)}</ul>
    `,
  );
  document.querySelector('#download')?.addEventListener('click', () => download(stays));
}

if (guest) showPlants();
