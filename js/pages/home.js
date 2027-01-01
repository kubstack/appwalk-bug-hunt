import { html } from '../lib/html.js';
import { link, showPage } from '../lib/layout.js';
import { hotelPicture, plantPicture } from '../lib/plants.js';
import { ROOMS, formatPrice } from '../lib/prices.js';

showPage(
  'A hotel for houseplants',
  html`
    <section class="hero">
      <div>
        <h1>You travel.<br />Your plants stay.</h1>
        <p class="lead">Leafy Inn waters, mists and turns your houseplants while you are away. They get a room with the right light, you get a holiday without a wilted surprise.</p>
        <p class="actions">
          <a class="button" href="${link('front-desk/book/')}">Book a stay</a>
          <a class="button quiet" href="${link('calculator/')}">Work out the price</a>
        </p>
      </div>
      ${hotelPicture()}
    </section>
    <section>
      <h2>A room for every root</h2>
      <ul class="cards">
        ${ROOMS.map(
          (room) => html`<li class="card">
            ${plantPicture(room.plant)}
            <h3>${room.name}</h3>
            <p>${room.suits}</p>
            <p><strong>${formatPrice(room.rate)}</strong> a night</p>
          </li>`,
        )}
      </ul>
    </section>
    <section>
      <h2>How it works</h2>
      <ol class="steps">
        <li><strong>Book at the front desk.</strong> You need no account. The desk prints a card with the number of the stay.</li>
        <li><strong>Bring your plant.</strong> We check its leaves, its soil and its mood.</li>
        <li><strong>Pick it up rested.</strong> With an account you find the care notes and key codes under My plants.</li>
      </ol>
    </section>
  `,
);
