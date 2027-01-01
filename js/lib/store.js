// The whole hotel lives in the browser of its visitor. Nothing is sent anywhere.

import { addDays, today } from './dates.js';

const HOTEL_KEY = 'leafy-inn';
const GUEST_KEY = 'leafy-inn-guest';

export const PLACES = 80;

const ACCOUNTS = [
  { id: 'olive', name: 'Olive Green', email: 'olive@leafy-inn.example', password: 'repot-me-gently' },
  { id: 'basil', name: 'Basil Root', email: 'basil@leafy-inn.example', password: 'no-cold-drafts' },
  { id: 'hazel', name: 'Hazel Moss', email: 'hazel@leafy-inn.example', password: 'rainwater-only' },
];

export const DEMO_ACCOUNT = ACCOUNTS[0];

function openingStays() {
  const start = today();
  const stay = (id, plant, species, plants, room, inDays, nights, more = {}) => ({
    id,
    plant,
    species,
    plants,
    room,
    arrival: addDays(start, inDays),
    departure: addDays(start, inDays + nights),
    misting: false,
    status: 'booked',
    owner: null,
    ...more,
  });
  return [
    stay(101, 'Spike', 'Golden barrel cactus', 1, 'windowsill', 3, 7),
    stay(102, 'Count Dracaena', 'Dracaena', 1, 'corner', 4, 10),
    stay(103, 'Boston Fern', 'Fern', 2, 'corner', 5, 6, {
      owner: 'olive',
      keyCode: '4471',
      note: 'Likes to be talked to. Nothing about the cat, please.',
    }),
    stay(104, 'Elvis Parsley', 'Parsley', 1, 'windowsill', 6, 5, {
      owner: 'basil',
      keyCode: '9026',
      note: 'Spare key is under the blue pot at 12 Garden Lane.',
    }),
    stay(105, 'Monty', 'Monstera', 1, 'greenhouse', 8, 14),
    stay(106, 'Lady Phalaenopsis', 'Moth orchid', 1, 'suite', 9, 9, {
      owner: 'hazel',
      keyCode: '3318',
      note: 'Three ice cubes on Sundays. Call 555-0142 before you repot her.',
    }),
    stay(107, 'Sir Climbs-a-lot', 'English ivy', 1, 'corner', 11, 8, {
      owner: 'olive',
      keyCode: '5580',
      note: 'Keep away from the curtains.',
      misting: true,
    }),
    stay(108, 'Maidenhair Fern', 'Fern', 1, 'greenhouse', 12, 4),
    stay(109, 'The Aloe Twins', 'Aloe vera', 2, 'windowsill', 15, 12, {
      owner: 'olive',
      keyCode: '6145',
      note: 'Water every second Friday, one cup for both.',
    }),
    stay(110, 'Palm Springs', 'Areca palm', 1, 'greenhouse', 18, 21),
    stay(111, 'Figaro', 'Fiddle-leaf fig', 1, 'greenhouse', 24, 10, {
      owner: 'olive',
      keyCode: '7702',
      note: 'Turn him a quarter every week, or he sulks.',
    }),
  ];
}

function readStays() {
  const saved = localStorage.getItem(HOTEL_KEY);
  if (saved) return JSON.parse(saved);
  const stays = openingStays();
  writeStays(stays);
  return stays;
}

function writeStays(stays) {
  localStorage.setItem(HOTEL_KEY, JSON.stringify(stays));
}

const byArrival = (one, other) => one.arrival.localeCompare(other.arrival) || one.id - other.id;

export function listStays() {
  return readStays().sort(byArrival);
}

export function findStay(id) {
  return readStays().find((stay) => stay.id === Number(id));
}

export function addStay(details) {
  const stays = readStays();
  const stay = {
    ...details,
    id: Math.max(...stays.map(({ id }) => id)) + 1,
    status: 'booked',
  };
  writeStays([...stays, stay]);
  return stay;
}

export function changeStay(id, changes) {
  writeStays(readStays().map((stay) => (stay.id === Number(id) ? { ...stay, ...changes } : stay)));
}

export function newKeyCode() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

export function signIn(email, password) {
  const account = ACCOUNTS.find(
    (candidate) => candidate.email === email.trim().toLowerCase() && candidate.password === password,
  );
  if (account) localStorage.setItem(GUEST_KEY, account.id);
  return Boolean(account);
}

export function signOut() {
  localStorage.removeItem(GUEST_KEY);
}

export function currentGuest() {
  return ACCOUNTS.find(({ id }) => id === localStorage.getItem(GUEST_KEY));
}

export function ownerName(stay) {
  return ACCOUNTS.find(({ id }) => id === stay.owner)?.name;
}

export function resetHotel() {
  localStorage.removeItem(HOTEL_KEY);
  localStorage.removeItem(GUEST_KEY);
}
