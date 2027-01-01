import { nightsBetween, today } from './dates.js';
import { MAX_PLANTS, findRoom } from './prices.js';

const MAX_NAME = 60;

/** Says what is wrong with the details of a stay, or nothing when it can be booked. */
export function problemWith({ plant, species, plants, room, arrival, departure }) {
  if (!plant.trim()) return 'Tell us the name of your plant.';
  if (plant.length > MAX_NAME || species.length > MAX_NAME) return `Names can have up to ${MAX_NAME} letters.`;
  if (!Number.isInteger(plants) || plants < 1 || plants > MAX_PLANTS) return `Enter a number of plants from 1 to ${MAX_PLANTS}.`;
  if (!findRoom(room)) return 'Choose a room.';
  if (!arrival || !departure) return 'Enter the day of arrival and the day of departure.';
  if (arrival < today()) return 'The day of arrival has already passed.';
  if (nightsBetween(arrival, departure) === 0) return 'A stay is at least one night.';
  return '';
}
