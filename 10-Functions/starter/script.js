'use strict';

// const bookings = [];
// const createBooking = function (
//   flightNum,
//   numPassenger = 1,
//   price = 100 * numPassenger
// ) {
//   const booking = {
//     flightNum,
//     numPassenger,
//     price,
//   };
//   console.log(booking);
//   bookings.push(booking);
// };
// createBooking('kira', undefined, 2);

// const flight = 'JH1243';
// const passenger = {
//   name: 'kirubel',
//   passport: 147852369,
// };
// const checkIn = function (flightNum, passenger) {
//   flightNum = 'km451';
//   passenger.name = 'amanueal';
//   if (passenger.passport === 147852369) {
//     // alert('check in');
//   } else alert('wrong passport');
// };
// checkIn(flight, passenger);
// console.log(flight);
// console.log(passenger);

// const oneWord = function (str) {
//   return str.replace(/ /g, '').toLowerCase();
// };

// console.log(oneWord('ggkk'));
// // const upperFirstSpell = function (str) {
// //   const word = str.slice(0, 1).toUpperCase() + str.slice(1).toLowerCase();
// //   return word;
// // };

// const upperFirstWord = function (str) {
//   const [word, ...other] = str.split(' ');
//   return [word.toUpperCase(), ...other].join(' ');
// };

// const transform = function (str, fn) {
//   console.log(fn(str));
// };
// transform('kira is the best', upperFirstWord);

// const firstUpper = function (str) {
//   return str.slice(0, 1).toUpperCase() + str.slice(1).toLowerCase();
// };

// const firstWord = function (str) {
//   const [first, ...others] = str.split(' ');
//   // return `${first.toUpperCase()} ${others.join(' ')}`;
//   return [first.toUpperCase(), ...others].join(' ');
// };

// const func = function (str, fn) {
//   const conv = fn(str);
//   console.log(conv);
// };

// func('the greatest thing in my life is cs', firstUpper);
// func('the greatest thing in my life is cs', firstWord);

// const greet = function (greet) {
//   return function (name) {
//     console.log(`${greet} ${name}`);
//   };
// };

// const greeting = greet => name => console.log(`${greet} ${name}`);

// greeting('hello')('amanueal');

const ride = {
  name: 'ride',
  code: 'RD',
  booking: [],
  book(flightNum, name) {
    console.log(
      `${name} booked a seat on ${this.name} transports ${this.code}${flightNum}`
    );
    this.booking.push([
      { flight: `${this.code}${flightNum}`, name: `${name}` },
    ]);
  },
};

ride.book('943', 'kirubel');
console.log(ride.booking);

const feres = {
  name: 'feres',
  code: 'FS',
  booking: [],
};

const book = ride.book;
// book(456, 'hkfhfb');
book.call(feres, 456, 'hkfhfb');
console.log(feres);

const book2 = ride.book;

book2.apply(feres, [323, 'kirubel']);

const bookfs = book.bind(feres);
bookfs(345, 'kira');
console.log(feres);

const bookfsr = book.bind(feres, 20);
bookfsr('kirubel');

ride.plane = 300;
ride.buy = function () {
  console.log(this);
  this.plane++;
  console.log(this.plane);
};

const buy = ride.buy;
document.querySelector('.buy').addEventListener('click', buy.bind(feres));

const param = val1 => {
  return function (val2) {
    return val1 + val2;
  };
};
// param(12, 23)();
const priset = param(10);
console.log(priset(5));

(() => {
  console.log('immediately invoke function expression (IIFE)');
})();

const clouser = function () {
  let i = 0;
  return () => {
    i++;
    console.log(`Number ${i}`);
  };
};

const clouse = clouser();
clouse();
console.dir(clouse);
