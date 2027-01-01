import { html } from '../lib/html.js';
import { announce, link, showPage } from '../lib/layout.js';
import { DEMO_ACCOUNT, signIn, signOut } from '../lib/store.js';

if (new URLSearchParams(location.search).has('out')) signOut();

showPage(
  'Sign in',
  html`
    <h1>Sign in</h1>
    <p class="lead">Upstairs you find your plants, their care notes and key codes.</p>
    <form id="sign-in" novalidate>
      <p class="problem" id="problem" role="alert" tabindex="-1" hidden></p>
      <label>Email <input name="email" type="email" autocomplete="username" /></label>
      <label>Password <input name="password" type="password" autocomplete="current-password" /></label>
      <p><button class="button">Sign in</button></p>
    </form>
    <p class="notice">Just visiting? Sign in as ${DEMO_ACCOUNT.name}:<br />
      <strong>${DEMO_ACCOUNT.email}</strong>, password <strong>${DEMO_ACCOUNT.password}</strong></p>
  `,
);

const form = document.querySelector('#sign-in');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (signIn(form.elements.email.value, form.elements.password.value)) location.assign(link('upstairs/'));
  else announce(document.querySelector('#problem'), 'The email or the password is wrong.');
});
