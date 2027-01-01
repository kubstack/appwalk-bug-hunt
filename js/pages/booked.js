import { problemWith } from '../lib/booking.js';
import { requireGuest } from '../lib/guest.js';
import { html } from '../lib/html.js';
import { link, showPage } from '../lib/layout.js';
import { billLines, priceOf, stayFacts } from '../lib/stay-view.js';
import { addStay, newKeyCode } from '../lib/store.js';

const guest = requireGuest();

function readDetails() {
  const sent = new URLSearchParams(location.search);
  const text = (name) => (sent.get(name) ?? '').trim();
  return {
    plant: text('plant'),
    species: text('species'),
    plants: Number(text('plants')),
    room: text('room'),
    arrival: text('arrival'),
    departure: text('departure'),
    misting: false,
  };
}

function showBooked() {
  const details = readDetails();
  const problem = problemWith(details);
  if (problem) {
    showPage(
      'Not booked',
      html`<h1>Not booked</h1><p>${problem}</p><p><a class="button" href="${link('upstairs/book/')}">Try again</a></p>`,
    );
    return;
  }
  const stay = addStay({ ...details, owner: guest.id, keyCode: newKeyCode(), note: '' });
  showPage(
    'Booked',
    html`
      <h1>${stay.plant} is booked</h1>
      <p class="lead">This is stay ${stay.id}. We have the key ready.</p>
      <div class="split">
        <dl class="facts">${stayFacts(stay)}</dl>
        <dl class="bill">${billLines(priceOf(stay))}</dl>
      </div>
      <p class="actions">
        <a class="button" href="${link('upstairs/')}">Back to my plants</a>
        <a class="button quiet" href="${link(`upstairs/stay/?id=${stay.id}`)}">Add a care note</a>
      </p>
    `,
  );
}

if (guest) showBooked();
