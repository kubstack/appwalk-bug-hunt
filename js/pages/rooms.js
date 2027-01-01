import { html } from '../lib/html.js';
import { link, showPage } from '../lib/layout.js';
import { ROOMS, formatPrice } from '../lib/prices.js';

showPage(
  'Rooms',
  html`
    <h1>Rooms and rates</h1>
    <p class="lead">Four rooms, four climates. Rates are per plant and night.</p>
    <table class="rates">
      <thead>
        <tr><th scope="col">Room</th><th scope="col">Light</th><th scope="col">Humidity</th><th scope="col">Good for</th><th scope="col">Rate</th></tr>
      </thead>
      <tbody>
        ${ROOMS.map(
          (room) => html`<tr>
            <th scope="row">${room.name}</th><td>${room.light}</td><td>${room.humidity}</td><td>${room.suits}</td><td>${formatPrice(room.rate)}</td>
          </tr>`,
        )}
      </tbody>
    </table>
    <p>Check-in, misting and the group discount are explained in the <a href="${link('rules/')}">house rules</a>.</p>
    <p><a class="button" href="${link('front-desk/book/')}">Book a stay</a></p>
  `,
);
