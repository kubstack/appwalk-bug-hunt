import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { addDays, formatDay, nightsBetween } from '../js/lib/dates.js';
import { html } from '../js/lib/html.js';
import { formatPrice, quote } from '../js/lib/prices.js';
import { addStay, changeStay, currentGuest, findStay, listStays, signIn, signOut, DEMO_ACCOUNT } from '../js/lib/store.js';

beforeEach(() => {
  const saved = new Map();
  globalThis.localStorage = {
    getItem: (key) => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value),
    removeItem: (key) => saved.delete(key),
  };
});

test('a bill adds up', () => {
  const bill = quote({ room: 'windowsill', plants: 3, nights: 4, misting: true });
  assert.deepEqual(
    Object.values(bill).map(formatPrice),
    ['$72.00', '$12.00', '$22.50', '$7.20', '$99.30'],
  );
  assert.equal(quote({ room: 'suite', plants: 1, nights: 2, misting: false }).total, 34);
});

test('days have no time zone', () => {
  assert.equal(addDays('2027-02-27', 3), '2027-03-02');
  assert.equal(nightsBetween('2027-03-10', '2027-03-17'), 7);
  assert.equal(formatDay('2027-05-10'), 'Mon, May 10, 2027');
});

test('text from a visitor stays text', () => {
  assert.equal(String(html`<b>${'<i>"&'}</b>${html`<br />`}`), '<b>&lt;i&gt;&quot;&amp;</b><br />');
});

test('a stay is kept and can be changed', () => {
  const stay = addStay({ plant: 'Fern', arrival: '2027-05-10', departure: '2027-05-12' });
  changeStay(stay.id, { note: 'Shade' });
  assert.equal(findStay(String(stay.id)).note, 'Shade');
  const days = listStays().map(({ arrival }) => arrival);
  assert.deepEqual(days, days.toSorted());
});

test('only the right password signs in', () => {
  assert.equal(signIn(DEMO_ACCOUNT.email, 'wrong'), false);
  assert.equal(currentGuest(), undefined);
  assert.equal(signIn(` ${DEMO_ACCOUNT.email.toUpperCase()} `, DEMO_ACCOUNT.password), true);
  assert.equal(currentGuest().id, DEMO_ACCOUNT.id);
  signOut();
  assert.equal(currentGuest(), undefined);
});
