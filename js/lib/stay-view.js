import { formatDay, nightsBetween } from './dates.js';
import { html } from './html.js';
import { findRoom, formatPrice, quote } from './prices.js';

export function plural(count, word) {
  return `${count} ${word}${count === 1 ? '' : 's'}`;
}

export function priceOf(stay) {
  return quote({ ...stay, nights: nightsBetween(stay.arrival, stay.departure) });
}

export function billLines({ roomPrice, checkIn, mistingPrice, discount, total }) {
  return html`
    <div><dt>Room</dt><dd>${formatPrice(roomPrice)}</dd></div>
    <div><dt>Check-in</dt><dd>${formatPrice(checkIn)}</dd></div>
    ${mistingPrice !== 0 && html`<div><dt>Daily misting</dt><dd>${formatPrice(mistingPrice)}</dd></div>`}
    ${discount !== 0 && html`<div><dt>Group discount, 10% off the room</dt><dd>${formatPrice(-discount)}</dd></div>`}
    <div class="total"><dt>Total</dt><dd>${formatPrice(total)}</dd></div>`;
}

/** The facts about a stay that anybody may see. */
export function stayFacts(stay) {
  return html`
    <div><dt>Plant</dt><dd>${stay.plant}</dd></div>
    ${stay.species && html`<div><dt>Species</dt><dd>${stay.species}</dd></div>`}
    <div><dt>Plants</dt><dd>${stay.plants}</dd></div>
    <div><dt>Room</dt><dd>${findRoom(stay.room).name}</dd></div>
    <div><dt>Arrival</dt><dd>${formatDay(stay.arrival)}</dd></div>
    <div><dt>Departure</dt><dd>${formatDay(stay.departure)}</dd></div>
    <div><dt>Length</dt><dd>${plural(nightsBetween(stay.arrival, stay.departure), 'night')}</dd></div>
    <div><dt>Daily misting</dt><dd>${stay.misting ? 'Yes' : 'No'}</dd></div>`;
}
