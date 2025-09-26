'use strict';

// Data needed for first part of the section
const openingHours = {
  thu: {
    open: 12,
    close: 22,
  },
  fri: {
    open: 11,
    close: 23,
  },
  sat: {
    open: 0, // Open 24 hours
    close: 24,
  },
};
const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],

  openingHours,
  orderPasta: function (ing1, ing2, ing3) {
    console.log(`yr delicious pasta with ${ing1}, ${ing2}, and ${ing3}`);
  },
  orderPizza: function (...params) {
    // oldder way function writting
    console.log(`yr delicious pasta with ${params}`);
  },
  newway(input) {
    // new way of writting function inside the obj
    console.log(input);
  },
  order(...input) {
    let sum = 0;
    for (const num of input) {
      sum += num;
    }
    return sum;
  },
};

// console.log(restaurant);

// console.log(restaurant.openingHours.mon?.close);
const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

// for (const day of days) {
//   const open = restaurant.openingHours[day]?.open;
//   console.log(`on ${day}, we open ${open}`);
// }

// console.log(restaurant.order?.(50, 20) || "method doesn't exist");
const families = [
  { name: 'kirubel', email: 'kirubelbewket@gmail.com', phone: '0962891340' },
];

// console.log(families[0]?.email);
// console.log(Object.keys(openingHours));
// for (const day of Object.keys(openingHours)){
//    console.log(day);
// }

// console.log(Object.values(openingHours));
// const entries = Object.entries(openingHours);

// for (const [i, el] of entries){
//   console.log(`on ${i}, we open at: ${el.open} and close at: ${el.close}`);
// }
// console.log('-------separation-------');
// // or we can use this way b/c it is an object
// for (const [i, {open, close}] of entries){
//   console.log(`on ${i}, we open at: ${open}, and close at: ${close}`);
// }

// const order = new Set(['orange', 'orange', 'orange', 'banana', 'apple', 'mango']);
// console.log(order.size);
// console.log(order.has('bread'));
// order.add('bread');
// console.log(order.has('bread'));
// order.delete('apple');
// console.log(order);

// for (const orders of order){
//   console.log(orders);
// }

// const name = ['kirubel', 'amanueal', 'efrata', 'rahel', 'kirubel', 'amanueal', 'efrata', 'rahel', 'kirubel', 'amanueal', 'efrata', 'rahel'];
// const nameUnique = [new Set(name)];
// // or we can use
// const names = [...nameUnique];

// const rest = new Map();
// const time = 13;
// rest.set('firstName', 'kirubel');

// rest
//   .set('lastName', 'bewket')
//   .set('age', 21)
//   .set('gender', 'male')
//   .set('open', 2)
//   .set('close', 12)
//   .set(true, 'good to play')
//   .set(false, 'he  is not good to play');
// console.log(rest.get('age'));
// console.log(rest.get(time >= rest.get('open') && time <= rest.get('close')));

// const arr = [1, 2];
// rest.set(arr, 'retrieved');
// console.log(rest.get(arr));
// const newmap = new Map([
//   ['firstName', 'kirubel'],
//   ['lastName', 'bewket'],
//   ['age', 21],
// ]);
// console.log(newmap);

// console.log(new Map(Object.entries(openingHours)));
// for (const [i, val] of newmap) console.log(i, val);

// const question = new Map([
//   ['question', 'What is the best programming language in the world?'],
//   [1, 'C'],
//   [2, 'Java'],
//   [3, 'JavaScript'],
//   ['correct', 3],
//   [true, 'Correct 🎉'],
//   [false, 'Try again!'],
// ]);

// console.log(question.get('question'));
// for (const [i, val] of question) {
//   if (typeof i === 'number') console.log(`answer, ${i}: ${val}`);
// }

// const answer = 3; //Number(prompt('your answer'));

// console.log(question.get(question.get('correct') === answer));

// console.log(question.entries());

const flights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

const shortner = str => str.slice(0, 3).toUpperCase();
for (const item of flights.split('+')) {
  const [type, from, to, time] = item.trim().split(';');
  const output = `${type.startsWith('_Delayed') ? '🔴' : ''}${type.replaceAll(
    '_',
    ' '
  )} from ${shortner(from)} to ${shortner(to)} (${time.replace(
    ':',
    'h'
  )})`.padStart(44);
  console.log(output);
}

// 🔴 Delayed Departure from FAO to TXL (11h25)
//              Arrival from BRU to FAO (11h45)
//   🔴 Delayed Arrival from HEL to FAO (12h05)
//
// console.log(rest.has('close'))

// const airline = 'Ethiopian airlines';
// const plane = 'boing 737';

// console.log(airline.indexOf('l'));
// console.log(airline.slice(10));

// console.log(airline.slice(0, airline.indexOf(' ')));
// console.log(airline.slice(airline.indexOf(' ') + 1, -1));

// const middleSeat = function (seat) {
//   console.log(
//     `${
//       seat.slice(-1) == 'B' || seat.slice(-1) == 'E'
//         ? 'it is middle seat'
//         : 'it is not middle seat'
//     }`
//   );
// };

// middleSeat('11B');
// middleSeat('11C');
// middleSeat('3E');

// console.log(airline.toLowerCase());
// console.log(airline.toUpperCase());

// const name = 'kIruBel';
// const newname = name[0].toUpperCase() + name.slice(1).toLowerCase();
// console.log(newname);

// const email = '   KruBeLbewKeT@gmail.CoM   \n';
// const newEmail = email.trim().toLowerCase();

// console.log(newEmail);

// ///// str replacing

// const USD = '100,20$';
// const ETB = USD.replace(',', '.').replace('$', ' birr');
// console.log(ETB);

// const announce = 'All passengers come to boarding door 23. Boarding door 23!';
// console.log(announce.replace('door', 'gate'));
// console.log(announce.replaceAll('door', 'gate'));

// console.log(announce.startsWith('All'));

// const str =
//   announce.startsWith('All') && announce.endsWith('23!')
//     ? 'part of announcement'
//     : 'part of announcement';
// console.log(str);

// const checkBaggage = function (items) {
//   console.log(
//     items.toLowerCase().includes('gun') || items.toLowerCase().includes('knife')
//       ? 'not elligiable'
//       : 'good to go'
//   );
//   // let check;
//   // if (items.includes('gun' || 'knife' || 'drug')) check = 'not elligiable';
//   // else check = 'good to go';
//   // console.log(check);
// };

// checkBaggage('i have laptop, gun, some food');
// checkBaggage('i have camera, pocket Knife, some food');
// checkBaggage('i have camera, some food');

const split = "i'm+a+very+good+web+developer";
// console.log(split.split('+'));
let item = '';
for (const x of split.split('+')) {
  item += `${x} `;
}
// console.log(item);
// const arr = [1, 2, 3, 4];
// const [x, y, z] = arr; // array destructuring

// console.log(z);

// let [first, , second] = restaurant.categories; //1st and 3rd elemment selected
// console.log(first, second);
// console.log(first, second);

// [first, second] = [second, first]; // exchanging variables
// console.log(first, second);
// const nasted = [4, 3, [5, 6]];
// const [i, , [j, k]] = nasted;

// console.log(i, j, k);

// const [p = 1, q = 1, r = 1] = [10, 11];
// console.log(p, q, r);

// const { openingHours, name, categories } = restaurant;

// console.log(categories);

// // const {menu = ['kirubel', 'amanueal']} = restaurant;
// const { menu = [], starterMenu: menu2 = [] } = restaurant;
// console.log(menu, menu2);

// const obj = { m: 21, a: 25, e: 12 };
// let e = 111;
// let a = 999;
// ({ e, a } = obj);

// console.log(e, a);

// const {
//   fri: { open, close },
// } = restaurant.openingHours;
// console.log(open, close);

// const arr2 = [7, 8, 9];
// const newarr = [1, 2, ...arr2];
// console.log(newarr);

// const newArr = [...restaurant.categories];
// console.log(newArr);

// const menu3 = [...restaurant.mainMenu, ...restaurant.categories];
// console.log(menu3);

// document.addEventListener('keydown', function (e){
//   console.table(e);
// });

// const ingrediant = [prompt('ingrediant 1?'),
// prompt('ingrediant 2?'),
// prompt('ingrediant 3?')
// ];

// restaurant.orderPasta(...ingrediant);

// const restaurant2 = {...restaurant};

// console.log(restaurant2);

// const arr = [1, 2, ...[3, 4]];

// const [a, b, ...others] = [1, 2, 3, 4, 5];
// console.log(others);

// const [food1, , food2, ...otherFood] = [
//   ...restaurant.mainMenu,
//   ...restaurant.starterMenu,
// ];
// console.log(food1, food2, otherFood);

// const { sat, ...otherDays } = { ...restaurant.openingHours };
// console.log(sat, otherDays);

// let sum = 0;
// const add = function (...input) {
//   for (let i = 0; i < input.length; i++) {
//     sum += input[i];
//   }
//   console.log(sum);
// };
// // add(5, 6, 9);
// const x = [23, 7, 56, 80];
// add(...x);

// // restaurant.orderPizza(...ingrediant);

// // console.log(0 && 'kira');
// const newx = restaurant.new || 10;
// console.log(newx);

// restaurant.orderPizza && restaurant.orderPizza('beqole', 'baqela', 'beqolt');

// const code = 0;
// const variable = code ?? 10;
// console.log(variable);

// const rest1 = {
//   name: 'amanueal',
//   numGuest: 20,
// };
// const rest2 = {
//   name: 'kirubel',
//   owner: 'kira',
// };

// rest2.numGuest = rest1.numGuest || 10;
// rest1.owner ||= rest2.owner;

// console.log(rest2.numGuest);
// console.log(rest1.owner);

// const menu = [...restaurant.mainMenu];
// console.log(menu);
// for (const run of menu) {
//   console.log(run);
// }

// console.log('------separation----');
// for (const item of menu.entries()) {
//   console.log(`${item[0]} : ${item[1]}`);
// }
// console.log('------separation----');

// for (const [i, el] of menu.entries()) {
//   console.log(`${i} : ${el}`);
// }
