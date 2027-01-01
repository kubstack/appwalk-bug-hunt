export const ROOMS = [
  {
    id: 'windowsill',
    name: 'Sunny Windowsill',
    rate: 6,
    light: 'Full sun',
    humidity: '40%',
    suits: 'Cacti, succulents, herbs',
    plant: 'cactus',
  },
  {
    id: 'corner',
    name: 'Shady Corner',
    rate: 5,
    light: 'Low light',
    humidity: '50%',
    suits: 'Snake plants, ivy, ferns',
    plant: 'snake',
  },
  {
    id: 'greenhouse',
    name: 'The Greenhouse',
    rate: 9,
    light: 'Bright, filtered',
    humidity: '70%',
    suits: 'Monsteras, palms, calatheas',
    plant: 'monstera',
  },
  {
    id: 'suite',
    name: 'Orchid Suite',
    rate: 15,
    light: 'Morning sun only',
    humidity: '80%',
    suits: 'Orchids and other divas',
    plant: 'orchid',
  },
];

export const CHECK_IN_FEE = 4;
export const MISTING_RATE = 1.5;
export const GROUP_SIZE = 3;
export const GROUP_DISCOUNT = 0.1;
export const MAX_PLANTS = 12;

export function findRoom(id) {
  return ROOMS.find((room) => room.id === id);
}

/** What a stay costs, line by line. The rules behind it are on the House rules page. */
export function quote({ room, plants, nights, misting }) {
  const roomPrice = findRoom(room).rate * plants * nights;
  const checkIn = CHECK_IN_FEE * plants;
  const mistingPrice = misting ? MISTING_RATE * plants * (nights + 1) : 0;
  const discount = plants >= GROUP_SIZE ? roomPrice * GROUP_DISCOUNT : 0;
  return {
    roomPrice,
    checkIn,
    mistingPrice,
    discount,
    total: roomPrice + checkIn + mistingPrice - discount,
  };
}

export function formatPrice(amount) {
  return amount < 0 ? `-$${(-amount).toFixed(2)}` : `$${amount.toFixed(2)}`;
}
