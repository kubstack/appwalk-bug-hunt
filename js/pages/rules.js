import { html } from '../lib/html.js';
import { link, showPage } from '../lib/layout.js';
import { CHECK_IN_FEE, MISTING_RATE, formatPrice } from '../lib/prices.js';

showPage(
  'House rules',
  html`
    <h1>House rules</h1>
    <p class="lead">Short, fair, and good for the roots.</p>
    <h2>Prices</h2>
    <ul>
      <li>The <a href="${link('rooms/')}">rate of a room</a> is for one plant and one night.</li>
      <li>Check-in costs ${formatPrice(CHECK_IN_FEE)} for each plant, once per stay.</li>
      <li>Daily misting costs ${formatPrice(MISTING_RATE)} for each plant and day. We mist on the day of arrival and on the day of departure too, so a stay of 4 nights has 5 misting days.</li>
      <li>Three or more plants in one stay get 10% off the price of the room. Check-in and misting stay at full price.</li>
    </ul>
    <h2>Stays</h2>
    <ul>
      <li>A stay is at least one night, from today on, for up to 12 plants. It takes one place in the hotel, however many plants come.</li>
      <li>Two plants may have the same name. Half of our guests are called Fern, so go by the number of the stay.</li>
      <li>You can cancel for free until the day of arrival. The place is free again at once.</li>
    </ul>
    <h2>Privacy</h2>
    <ul>
      <li>The guest book at the <a href="${link('front-desk/')}">front desk</a> is open to everyone. It shows plants, rooms and days.</li>
      <li>Care notes and key codes are for the owner of the plant only.</li>
      <li>Stays booked without an account can be cancelled at the front desk by anyone who is there. Stays booked with an account can be changed only by their owner.</li>
    </ul>
  `,
);
