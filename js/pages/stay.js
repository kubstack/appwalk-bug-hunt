import { html } from '../lib/html.js';
import { link, showPage } from '../lib/layout.js';
import { billLines, priceOf, stayFacts } from '../lib/stay-view.js';
import { changeStay, findStay } from '../lib/store.js';

const address = new URLSearchParams(location.search);
const stay = findStay(address.get('id'));

function showMissing() {
  showPage(
    'Stay not found',
    html`<h1>Stay not found</h1>
      <p>There is no stay with this number.</p>
      <p><a class="button" href="${link('front-desk/')}">Back to the front desk</a></p>`,
  );
}

function cancelPart() {
  if (stay.status === 'cancelled') return html`<p class="notice">This stay is cancelled.</p>`;
  if (stay.owner) return html`<p>Booked with an account. Its owner can change it under <a href="${link('upstairs/')}">My plants</a>.</p>`;
  return html`<button class="button danger" id="cancel">Cancel this stay</button>
    <dialog id="sure" aria-labelledby="sure-title">
      <h2 id="sure-title">Cancel the stay of ${stay.plant}?</h2>
      <p>The place goes to another plant at once.</p>
      <p class="actions">
        <button class="button danger" id="yes">Yes, cancel it</button>
        <button class="button quiet" id="no">Keep the stay</button>
      </p>
    </dialog>`;
}

function showStay() {
  showPage(
    `Stay ${stay.id}`,
    html`
      ${address.has('new') && stay.status === 'booked' && html`<p class="notice" role="status">Booked. We look forward to meeting ${stay.plant}.</p>`}
      <h1>Stay ${stay.id}</h1>
      <div class="split">
        <dl class="facts">${stayFacts(stay)}</dl>
        <dl class="bill">${billLines(priceOf(stay))}</dl>
      </div>
      ${cancelPart()}
      <p><a href="${link('front-desk/')}">Back to the front desk</a></p>
    `,
  );
  const sure = document.querySelector('#sure');
  if (!sure) return;
  document.querySelector('#cancel').addEventListener('click', () => sure.showModal());
  document.querySelector('#no').addEventListener('click', () => sure.close());
  document.querySelector('#yes').addEventListener('click', () => {
    changeStay(stay.id, { status: 'cancelled' });
    location.assign(link(`front-desk/?cancelled=${stay.id}`));
  });
}

if (stay) showStay();
else showMissing();
