import { html } from './html.js';

const LEAVES = {
  cactus: html`<path d="M38 70V34a12 12 0 0 1 24 0v36z" fill="#4f8a5b" />
    <path d="M38 56H30a7 7 0 0 1-7-7v-7a4 4 0 0 1 8 0v6h7zM62 50h8a7 7 0 0 0 7-7v-5a4 4 0 0 0-8 0v4h-7z" fill="#5d9c69" />
    <path d="M45 34v30M50 30v36M55 34v30" stroke="#d8ecd0" stroke-width="1.2" stroke-dasharray="2 4" />
    <circle cx="50" cy="21" r="4.5" fill="#f08a7b" />`,
  snake: html`<path d="M42 70C34 50 36 30 40 14c6 16 8 36 6 56z" fill="#3f7a53" />
    <path d="M50 70C46 46 49 26 54 8c6 20 6 42 3 62z" fill="#5b9a5f" />
    <path d="M57 70c1-20 5-32 13-44 1 16-3 32-8 44z" fill="#3f7a53" />
    <path d="M39 32l5 3M39 46l6 2M52 28l6 3M51 44l7 2M64 46l-5 4" stroke="#cfe3a4" stroke-width="1.6" />`,
  monstera: html`<path d="M50 72C50 56 48 48 40 40M50 72c0-18 4-28 16-36M50 72c-2-12-10-16-20-16" stroke="#3b6b4b" stroke-width="2.4" fill="none" />
    <path d="M44 44C26 44 20 30 26 14c16 0 26 12 22 28l-8-6 2 6-9-4z" fill="#4c9160" />
    <path d="M62 40c-4-16 4-28 20-30 6 16-2 30-18 32l6-8-7 3 1-8z" fill="#3f7f55" />
    <path d="M34 60c-12 2-20-4-22-14 12-4 22 2 24 12z" fill="#62a873" />`,
  orchid: html`<path d="M50 72C46 50 52 28 70 18" stroke="#5b8a4f" stroke-width="2.4" fill="none" />
    <path d="M50 70c-8-8-20-8-28-2 8 6 20 8 28 2zM50 70c8-8 20-6 28 0-8 6-20 6-28 0z" fill="#4c9160" />
    <g fill="#e6a5cf"><circle cx="68" cy="14" r="6" /><circle cx="78" cy="20" r="6" /><circle cx="68" cy="26" r="6" /><circle cx="52" cy="30" r="5" /><circle cx="61" cy="36" r="5" /><circle cx="50" cy="40" r="5" /></g>
    <circle cx="71" cy="20" r="3.4" fill="#b2427f" /><circle cx="54" cy="35.5" r="3" fill="#b2427f" />`,
  fern: html`<g fill="none" stroke="#4c9160" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 6">
      <path d="M50 70C46 44 34 30 16 30" /><path d="M50 70C52 42 66 28 84 30" />
      <path d="M50 70C48 40 44 22 34 10" /><path d="M50 70C52 40 58 20 68 10" />
      <path d="M50 70C38 56 26 52 12 54" /><path d="M50 70C62 56 74 52 88 54" /></g>
    <g fill="none" stroke="#2f6b45" stroke-width="1.6"><path d="M50 70C46 44 34 30 16 30M50 70C52 42 66 28 84 30M50 70C48 40 44 22 34 10M50 70C52 40 58 20 68 10M50 70C38 56 26 52 12 54M50 70C62 56 74 52 88 54" /></g>`,
};

const POTS = { cactus: '#c9683f', snake: '#35657a', monstera: '#d59a3a', orchid: '#8a5a86', fern: '#b5543b' };

function drawing(kind) {
  const pot = POTS[kind];
  return html`${LEAVES[kind]}
    <path d="M30 72h40l-5 30a5 5 0 0 1-5 4H40a5 5 0 0 1-5-4z" fill="${pot}" />
    <rect x="27" y="67" width="46" height="9" rx="3" fill="${pot}" /><rect x="27" y="67" width="46" height="9" rx="3" fill="#fff" opacity=".18" />
    <circle cx="44" cy="86" r="2" fill="#20312a" /><circle cx="56" cy="86" r="2" fill="#20312a" />
    <path d="M46 92q4 4 8 0" stroke="#20312a" stroke-width="1.8" fill="none" stroke-linecap="round" />`;
}

/** A potted plant. It only decorates, so screen readers skip it. */
export function plantPicture(kind) {
  return html`<svg class="plant" viewBox="0 0 100 108" aria-hidden="true">${drawing(kind)}</svg>`;
}

/** The hotel with a guest in every window. */
export function hotelPicture() {
  const windows = [
    ['fern', 'cactus', 'orchid'],
    ['monstera', 'snake', 'fern'],
  ];
  return html`<svg class="hotel" viewBox="0 0 420 400" aria-hidden="true">
    <ellipse cx="210" cy="384" rx="200" ry="13" fill="#cfdcc0" />
    <path d="M52 96 210 24l158 72z" fill="#b5543b" /><path d="M52 96 210 24l158 72z" fill="#fff" opacity=".08" />
    <circle cx="210" cy="68" r="15" fill="#fbf6e9" /><path d="M210 78c-9-6-9-16 0-21 9 5 9 15 0 21z" fill="#4c9160" />
    <rect x="66" y="96" width="288" height="286" fill="#f6e3c0" /><rect x="58" y="92" width="304" height="12" rx="3" fill="#e2c58f" />
    <rect x="66" y="196" width="288" height="5" fill="#e2c58f" /><rect x="66" y="294" width="288" height="5" fill="#e2c58f" />
    ${windows.map((floor, row) =>
      floor.map((kind, column) => {
        const x = 86 + column * 88;
        const y = 112 + row * 98;
        return html`<rect x="${x}" y="${y}" width="72" height="76" rx="34" fill="#cfe6ea" stroke="#fffaf0" stroke-width="5" />
          <svg x="${x + 7}" y="${y + 9}" width="58" height="64" viewBox="0 0 100 108">${drawing(kind)}</svg>
          <rect x="${x - 5}" y="${y + 72}" width="82" height="7" rx="3" fill="#35657a" />`;
      }),
    )}
    <rect x="180" y="316" width="60" height="66" rx="28" fill="#1f5138" /><rect x="180" y="346" width="60" height="36" fill="#1f5138" /><circle cx="229" cy="354" r="3" fill="#f0c869" />
    <rect x="140" y="301" width="140" height="18" rx="5" fill="#1f5138" /><text x="210" y="314.5" text-anchor="middle" font-size="12" font-weight="700" letter-spacing="2" fill="#fbf6e9">LEAFY INN</text>
    <svg x="84" y="316" width="62" height="67" viewBox="0 0 100 108">${drawing('monstera')}</svg>
    <svg x="276" y="316" width="62" height="67" viewBox="0 0 100 108">${drawing('snake')}</svg>
  </svg>`;
}
