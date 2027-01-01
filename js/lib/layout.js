import { html } from './html.js';
import { currentGuest } from './store.js';

/** The folder the hotel is served from: "/" on a computer, "/<repository>/" on GitHub Pages. */
const HOME = new URL('../../', import.meta.url);

export function link(path = '') {
  return new URL(path, HOME).pathname + new URL(path, HOME).search + new URL(path, HOME).hash;
}

const MENU = [
  { path: 'rooms/', label: 'Rooms' },
  { path: 'calculator/', label: 'Calculator' },
  { path: 'rules/', label: 'House rules' },
  { path: 'front-desk/', label: 'Front desk' },
  { path: 'upstairs/', label: 'My plants' },
];

function menuLink({ path, label }) {
  const current = location.pathname.startsWith(link(path));
  return html`<li><a href="${link(path)}" ${current ? html`aria-current="page"` : ''}>${label}</a></li>`;
}

/** Puts a page into the frame that all pages share. */
export function showPage(title, content) {
  const guest = currentGuest();
  document.title = `${title} | Leafy Inn`;
  document.body.innerHTML = html`
    <a class="skip" href="#content">Skip to content</a>
    <header class="top">
      <a class="brand" href="${link()}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22C3 16 3 7 12 2c9 5 9 14 0 20z" fill="currentColor" /><path d="M12 20V8" stroke="#fbf6e9" stroke-width="1.6" /></svg>
        Leafy Inn
      </a>
      <nav aria-label="Main"><ul>${MENU.map(menuLink)}</ul></nav>
    </header>
    <main id="content" tabindex="-1">${content}</main>
    <footer>
      <div>
        <p><strong>Leafy Inn</strong><br />A hotel for houseplants. You travel, they stay.</p>
        <nav aria-label="More"><ul>
          <li><a href="${link('rules/')}">House rules</a></li>
          <li><a href="${link('opening-hours/')}">Opening hours</a></li>
          <li><a href="${link('contact/')}">Contact</a></li>
          ${guest && html`<li><a href="${link('upstairs/sign-in/?out')}">Sign out ${guest.name}</a></li>`}
        </ul></nav>
      </div>
      <p class="small">The hotel and its guests are made up. What you enter stays in your browser.</p>
    </footer>`;
}

/** Moves the focus to a message, so that it is seen, and announced by a screen reader. */
export function announce(element, message) {
  element.textContent = message;
  element.hidden = !message;
  if (message) element.focus();
}
