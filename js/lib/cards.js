// The texts of the cards are encoded, so that nobody reads a solution by accident.

export function encodeCard(card) {
  const bytes = new TextEncoder().encode(JSON.stringify(card));
  return btoa(String.fromCharCode(...bytes));
}

export function decodeCard(text) {
  const bytes = Uint8Array.from(atob(text.trim()), (character) => character.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

export function cardFile(number) {
  return `${String(number).padStart(2, '0')}.txt`;
}
