'use strict';

// console.log(1 === 1.0);

// // converting to a number
// console.log(Number('21')); // converting to a number
// console.log(+'21'); // easyer way (+, _)

// console.log('-----------------------------------------');

// console.log(Number.parseInt('21 kira', 10)); // clear strings after a number
// console.log(Number.parseInt('21 kira', 10)); // 10 = base 10 (0-9), 2 = base 2 (0,1) binary numbers,in default it is 10 & cant read decimal nums

// console.log(Number.parseFloat('21.330rem')); // like int but for decimal nums

// console.log('-----------------------------------------');

// console.log(Number.isNaN('20')); // isNaN = is not a number  checks a num
// console.log(Number.isNaN('20px')); // false b/c it is a regular varialbe
// console.log(Number.isNaN(+'20px')); // true whene converted to a num
// console.log(Number.isNaN(20 / 0)); // false b/c 20/0 = infinity
// // console.log(Number.isNaN(20 / 0)); // recommended for checking NaN

// console.log('-----------------------------------------');

// console.log(Number.isFinite(20)); // isFinite = is not infinity
// console.log(Number.isFinite('20')); // recommended for checking nums
// console.log(Number.isFinite(20 / 0)); // false b/b 20/0 if infinity

// console.log('-----------------------------------------');

// console.log(Number.isInteger(20)); // check for integer
// console.log(Number.isInteger(20.0));
// console.log(Number.isInteger(20.1));
// console.log(Number.isInteger(20 / 0));

//////////////////////////////////////////////////////////////

// Math
// console.log(Math.sqrt(4));
// console.log(25 ** (1 / 2)); // Math.sqrt(25)
// console.log(8 ** (1 / 3)); // cubic root of 8

// console.log('-----------------------------------------');

// console.log(Math.max(1, 3, 2, 5, 6)); // highest num
// console.log(Math.max(1, 3, 2, 5, '6')); // work
// console.log(Math.max(1, 3, 2, 5, '6px')); // not work

// console.log(Math.min(1, 3, 2, 5, 6)); // like max but lowest number

// console.log('-----------------------------------------');

// console.log(Math.PI); // it is pi 3.14~

// console.log('-----------------------------------------');

///////////////////////////////////////////////////////////////

// // random number
// console.log(Math.random() * 10); // generate random num 0 - 1 in decimal
// console.log(Math.floor(Math.random())); // convert to int
// const randInt = (min, max) => Math.trunc(Math.random() * (max - min) + min);
// // eg min = 10, max = 20, randNum * (20 - 10) + 10
// // randNum * 10 (0 - 9) + 10 = 10 - 20;

// console.log(randInt(1, 5));

// console.log('-----------------------------------------');

/////////////////////////////////////////////////////////////////////////

// // rounding int's
// console.log(Math.trunc(20.3)); // remove decimal parts 20

// console.log(Math.ceil(20.3)); // convert to highest int 21

// console.log(Math.floor(20.3)); // convert to lowest integer 20

// console.log(Math.trunc(-20.3)); // return -20 not for negative nums
// console.log(Math.floor(-20.3)); // return -21 (recommended) not (trunc)

// console.log('-----------------------------------------');
// rounding decimal's
// console.log((22.35).toFixed(0)); // cut any decimal part but returns string
// console.log((22.35).toFixed(3)); // display 3 decimal part  22.350
// console.log((22.35202).toFixed(2)); // display 2 decimal part  22.35~

///////////////////////////////////////////////////////////////////

// // reminder operator %
// console.log(5 / 2); // = 1 b/c 5/2 = 2*2+1

// const evenOdd = num => (+num % 2 === 0 ? 'even number' : 'odd number');

// console.log(evenOdd(5));
// console.log(evenOdd(4));

/////////////////////////////////////////////////////////

// // big int
// console.log(Number.MIN_SAFE_INTEGER);
// console.log(Number.MAX_SAFE_INTEGER);

// console.log('-----------------------------------------');
// console.log(2 ** 53 - 1);
// console.log(2 ** 53 + 1);

// console.log(364468451344649468848464868848n);
// console.log(BigInt(364468451));
// console.log(20n > 15);
// console.log(20n === 20); // '===' false b/c of type and value
// console.log(20n == 20); // '==' true b/c of value
// console.log(20n * BigInt(20)); // convert 20 to big int

// // Math. method is not work eg Math.sqrt(20n)
// // in divission it returns the lowwest num eg 10n / 3n = 3n, 11n / 3n = 3n
// console.log(9n / 10n); // 0 in big int
// console.log(9 / 10); // 0.9 in normal int

////////////////////////////////////////////////

// create date's
const now = new Date();
// console.log(now);
// console.log(new Date());

// const dates = new Date('Tue Nov 19 2030 00:31:17');
// console.log(dates.getFullYear()); // never use getYear()
// console.log(dates.getMonth());
// console.log(dates.getDate()); // day of the month
// console.log(dates.getDay()); // day of the month
// console.log(dates.getHours());
// console.log(dates.getMinutes());
// console.log(dates.getSeconds());
// console.log(dates.getMilliseconds());
// console.log(dates.toDateString()); // displays like Tue Nov 19 2030
// console.log(dates.toISOString()); // international 2030-11-18T21:31:17.000Z

// console.log(dates.getTime()); // time stamp in molliseconds 1921267877000
// // time stamp is used for calculate how many days left from 1 day to another day
// console.log(Number(dates)); // getting time stamp in other way
// console.log(+dates); // getting time stamp in other way converting to a number

// console.log(Date.now()); // new way of getting time stamp for current date

// // for every get methods there is set method
// dates.setFullYear(2050);
// console.log(dates.toDateString()); // Sat Nov 19 2050

const daysPassed = (day1, day2) => {
  console.log(Math.abs((+day1 - +day2) / (1000 * 60 * 60 * 24)));
};

daysPassed(new Date(2030, 11, 18), new Date(2030, 12, 18));
// console.log(new Date(2022, 10, 15) - new Date(2022, 11, 15));
console.log(new Date().toISOString());

console.log(navigator.language); //getting a language that you use from the browser

const date = new Date();
// internationalissing a date

console.log(new Intl.DateTimeFormat('af-ET').format(date));

const num = 25463489.36454;

// internationalissing a number
// console.log(new Intl.NumberFormat('en-US').format(num));
// console.log(new Intl.NumberFormat('en-UK').format(num));
// console.log(new Intl.NumberFormat('af-ET').format(num));

// setting up options for a number
const setups = {
  // style: 'unit', //1 for formulla's
  // unit: 'mile-per-hour',
  ////////////////////////////////////////////////

  // style: 'unit', //2 for SI units
  // unit: 'celsius',
  //////////////////////////////////////////////

  style: 'currency', //3 for monney (currency)
  currency: 'EUR',
  //////////////////////////////////////////////

  // style: 'percent', //4 for percentage
  // useGrouping: false, //5 disable group's eg 25,463,489.365 => 25463489.365
};
console.log(new Intl.NumberFormat('en-US', setups).format(num));
console.log(new Intl.NumberFormat('en-UK', setups).format(num));
console.log(new Intl.NumberFormat('af-ET', setups).format(num));

//////////////////////////////////////////////////////////
// time

// setTimeout is not like others
// it calls a function in a sertain amount of time
// setTimeout(() => console.log('js is good'), 3000);
setTimeout(
  (fname, lname) => console.log(`my name is ${fname} ${lname}`),
  3000,
  'kirubel', // passing a variable
  'bewket'
); // how to pass parametters on setTime out (fname = 'kirubel',  lname = 'bewket') after 3000 milisecond or 3 second & it will not stop counting unless we stop it

const ingr = ['amanueal', 'bewket', 'hareg'];
const timer = setTimeout(
  (fname, lname) => console.log(`my brother name is ${fname} ${lname}`),
  2000,
  ...ingr
);

if (ingr.includes('hareg')) clearTimeout(timer); // stoping timeout

// setInterval is like setTimeout
// it calls a function in a sertain amount of time interval

// setInterval(() => console.log('js php'), 1000); // every 1s ti will diplay js php
const interval = setInterval(() => {
  const now = new Date();
  console.log(
    `${now.getHours() - 6} : ${now.getMinutes()} : ${now.getSeconds()}`
  );
}, 1000);

clearInterval(interval); // stoping the interval

const timers = () => {
  const now = new Date();
  setTimeout(() => {
    console.log(
      `${now.getHours() - 6} : ${now.getMinutes()} : ${now.getSeconds()}`
    );
  }, 0);
  return now.getMinutes() + 10;
};

const recent = 10;

// setInterval(() => {
//   timers();
// }, 1000);

// console.log(timers());

// let time = 10;

// const intr = setInterval(() => {
//   console.log(time);
//   time--;
//   if (time < 0) clearInterval(intr);
// }, 1000);

// setInterval(() => {
//   console.log(new Date(10000).getMinutes());
// }, 1000);

let tm = new Date().getMinutes();
let tm2 = new Date().getSeconds();

// const ttm = setInterval(() => {
//   tm--;
// }, 3600000);

// const ttm2 = setInterval(() => {
//   console.log(tm, tm2--);
// }, 1000);
