import { html } from '../lib/html.js';
import { showPage } from '../lib/layout.js';

showPage(
  'Contact',
  html`
    <h1>Contact</h1>
    <p class="lead">The front desk is happy to talk, and so are the plants.</p>
    <div class="split">
      <section>
        <h2>Where we are</h2>
        <address>Leafy Inn<br />7 Chlorophyll Street<br />Greenfield</address>
        <p>Phone: 555-0107<br />Email: desk@leafy-inn.example</p>
      </section>
      <section>
        <h2>When we are open</h2>
        <p>Monday to Friday, 8 am to 6 pm<br />Saturday and Sunday, 9 am to 2 pm</p>
        <p>Plants can be brought and picked up at these hours only. At night they need the dark.</p>
      </section>
    </div>
  `,
);
