import { requireGuest } from '../lib/guest.js';
import { html } from '../lib/html.js';
import { link, showPage } from '../lib/layout.js';
import { billLines, priceOf, stayFacts } from '../lib/stay-view.js';
import { changeStay, findStay, ownerName } from '../lib/store.js';

const MAX_NOTE = 300;

const guest = requireGuest();
const stay = findStay(new URLSearchParams(location.search).get('id'));

function showMissing() {
  showPage(
    'Stay not found',
    html`<h1>Stay not found</h1>
      <p>You have no stay with this number.</p>
      <p><a class="button" href="${link('upstairs/')}">Back to my plants</a></p>`,
  );
}

function showStay() {
  showPage(
    `${stay.plant}, stay ${stay.id}`,
    html`
      <h1>${stay.plant}</h1>
      <p class="lead">Stay ${stay.id}, booked by ${ownerName(stay)}</p>
      ${stay.status === 'cancelled' && html`<p class="notice">This stay is cancelled.</p>`}
      <div class="split">
        <dl class="facts">${stayFacts(stay)}<div><dt>Key code</dt><dd>${stay.keyCode}</dd></div></dl>
        <dl class="bill">${billLines(priceOf(stay))}</dl>
      </div>
      <form id="care">
        <label>Care note <textarea name="note" rows="3" maxlength="${MAX_NOTE}">${stay.note}</textarea></label>
        <p><button class="button">Save note</button></p>
        <p id="saved" role="status"></p>
      </form>
      <p><a href="${link('upstairs/')}">Back to my plants</a></p>
    `,
  );
  const form = document.querySelector('#care');
  const saved = document.querySelector('#saved');
  form.addEventListener('input', () => {
    saved.textContent = '';
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (stay.owner !== guest.id) {
      saved.textContent = 'Only the owner can change this note.';
      return;
    }
    changeStay(stay.id, { note: form.elements.note.value.trim() });
    saved.textContent = 'Note saved.';
  });
}

if (guest) {
  if (stay?.owner) showStay();
  else showMissing();
}
