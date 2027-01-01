import { link } from './layout.js';
import { currentGuest } from './store.js';

/** The signed-in guest. Without one the visitor is sent to the sign-in page. */
export function requireGuest() {
  const guest = currentGuest();
  if (!guest) location.replace(link('upstairs/sign-in/'));
  return guest;
}
