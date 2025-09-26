'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
///////////////////////////////////////////////////

// const fill = movements.filter(fill => fill > 0);
// // console.log(fill);

// const fil = [];
// for (const x of movements) x > 0 || fil.push(x);

// console.log(fil);

// console.log(movements);
// const dip = movements.reduce((acc, mov, i) => acc + mov, 0);
// const dips = movements.reduce(function (acc, mov, i) {
//   console.log(`terrator ${i}: ${acc}`);
//   return acc + mov;
// }, 0);
// console.log(dip);

// let sum = 0;
// for (const x of movements) {
//   // console.log(`iterrator ${i}: ${x}`);
//   sum += x;
// }
// console.log(sum);
/////////////////////////////////////////////////

// for (const [i, movement] of movements.entries()) {
//   if (movement > 0) {
//     console.log(`${i} you deposited ${movement}`);
//   } else {
//     console.log(`${i} you withdrew ${Math.abs(movement)}`);
//   }
// }

// movements.forEach((movement, index) => {
//   if (movement > 0)
//     console.log(`${index}  you deposited from foreach ${movement}`);
//   else console.log(`${index}  you withdrew from foreach ${Math.abs(movement)}`);
//   // the 2nd param is index of the array (index)
//   // the 1st param is element of the array (movement)
// });

// currencies.forEach(function (val, key, map) {
//   console.log(`${val}: ${key}`);
// });

// console.log('-----SET----');

// const sets = new Set(['usd', 'birr', 'eur', 'birr', 'eur']);
// console.log(sets);
// sets.forEach(function (val) {
//   console.log(`${val}`);
// });
///////////////////////////////////////

// const arr = [[1, 2, 3], [4, 5, 6], 7, 8, 9];
// console.log(arr.flat()); // it will extracts to one array
// const arrDeep = [[[1, [[[2]]]], 3], [[4, 5], 6], 7, 8, 9];
// console.log(arrDeep.flat(5));//it is label of nasted array to extract to one

/////////////////////////////////////////////////////

// const mov = movements.map(function (val) {
//   return val * 1.1;
// });

// console.log(mov);

// const move = [];
// for (const i of movements) {
//   move.push(i * 1.1);
// }
// console.log(move);

// const arrow = movements.map(
//   (mov, i) =>
//     `movement ${i + 1}  ${mov > 0 ? 'diposited' : 'withdrew'} ${Math.abs(mov)}`
// );

// console.log(arrow);
////////////////////////////////////
///////////////////////////////////

// let arr = ['a', 'b', 'c', 'd', 'e'];
// console.log(arr.slice(2));

// console.log(arr.splice(2));

// arr.splice(1, 2); // starts with position 1 and delete 2 elements

// console.log(arr);
// arr = ['a', 'b', 'c', 'd', 'e'];
// const arr2 = ['j', 'i', 'h', 'g', 'f'];
// arr2.reverse();
// const concatinatedArr = arr.concat(arr2);

// console.log(concatinatedArr);

// console.log(concatinatedArr.join(' - '));

// console.log(arr.at(-1));

// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const account5 = {
  owner: 'Kirubel Bewket',
  movements: [400, 10000, -700, -50, 900],
  interestRate: 1,
  pin: 5555,
};

const account6 = {
  owner: 'mequanint gettachew',
  movements: [400, 10000, -700, -50, 900, 90000000000],
  interestRate: 1,
  pin: 7777,
};

const accounts = [account1, account2, account3, account4, account5, account6];
// const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

const displayMovements = function (movement, sort = false) {
  containerMovements.innerHTML = '';

  const movs = sort ? movement.slice().sort((a, b) => a - b) : movement;

  movs.forEach(function (mov, i) {
    const type = mov < 0 ? 'withdrawal' : 'deposit';
    const html = `
    <div class="movements__row">
      <div class="movements__type movements__type--${type}">${
      i + 1
    } ${type}</div>
      <div class="movements__value">${mov}€</div>
    </div>`;
    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

const createUserName = function (name) {
  name.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(val => val[0])
      .join('');
  });
};

createUserName(accounts);

const calcPrintBalance = function (acc) {
  acc.balance = acc.movements.reduce((acc, cur) => acc + cur, 0);
  labelBalance.textContent = acc.balance + '$';
};

const displaySummary = function (movements) {
  const inc = movements.movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov, 0);
  const outc = movements.movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov, 0);
  const interest = movements.movements
    .filter(mov => mov > 0)
    .map(mov => (mov * movements.interestRate) / 100)
    .filter(inter => inter >= 1)
    .reduce((acc, mov) => acc + mov, 0);

  labelSumIn.textContent = `${inc}€`;
  labelSumOut.textContent = `${Math.abs(outc)}€`;
  labelSumInterest.textContent = `${interest}€`;
};

const updateUI = acc => {
  displaySummary(acc);
  displayMovements(acc.movements);
  calcPrintBalance(acc);
};

///////////////////////////////////////////////

btnLogin.addEventListener('click', e => {
  e.preventDefault();

  if (inputLoginUsername.value !== '' && inputLoginPin.value !== '') {
    const users = accounts.find(
      acc => acc.username === inputLoginUsername.value
    );
    if (users?.pin === Number(inputLoginPin.value)) {
      updateUI(users);
      labelWelcome.textContent = `welcome back ${users.owner.split(' ')[0]}`;

      containerApp.style.opacity = '100%';
      inputLoginUsername.value = inputLoginPin.value = '';
      inputLoginPin.blur(); // used to lose foccus

      /////////////////////////////////////////////////////

      btnTransfer.addEventListener('click', e => {
        e.preventDefault();
        const to = inputTransferTo.value;
        const amount = Number(inputTransferAmount.value);
        const usrname = accounts.find(usr => usr.username === to);

        if (
          usrname?.username !== users.username &&
          amount > 0 &&
          amount <= users.balance
        ) {
          usrname.movements.push(amount);
          users.movements.push(-amount);
          updateUI(users);
        }
        inputTransferAmount.value = inputTransferTo.value = '';
        inputTransferAmount.blur();
      });

      /////////////////////////////////////////////////////

      btnLoan.addEventListener('click', e => {
        e.preventDefault();
        const loan = Number(inputLoanAmount.value);
        if (users.movements.some(mov => mov >= loan * 0.1) && loan > 0) {
          users.movements.push(loan);
          updateUI(users);
        }
      });

      ///////////////////////////////////////////////////

      btnClose.addEventListener('click', e => {
        e.preventDefault();
        if (
          users.pin === Number(inputClosePin.value) &&
          users.username === inputCloseUsername.value
        ) {
          const accDel = accounts.findIndex(
            del => del.username === users.username
          );
          accounts.splice(accDel, 1);
          containerApp.style.opacity = 0;
          inputClosePin.value = inputCloseUsername.value = '';
        }
      });

      ////////////////////////////////////////////////////////////
      let sorted = false;

      btnSort.addEventListener('click', e => {
        e.preventDefault();
        displayMovements(users.movements, !sorted);
        sorted = !sorted;
      });
    }
  }
});

// const accMovements = accounts
//   .map(mov => mov.movements)
//   .flat() // flat the array or it convert's nasted array to single array
//   .reduce((acc, mov) => acc + mov, 0);
// console.log(accMovements);

// const flatacc = accounts
//   .flatMap(mov => mov.movements) // flatting the array and map it
//   .reduce((acc, map) => acc + map, 0);
// console.log(flatacc);

// console.log(movements);

// movements.sort((a, b) => b - a);
// console.log(movements);

// document.addEventListener('click', e => {
//   const movUI = Array.from(
//     document.querySelectorAll('.movements__value'),
//     mov => Number(mov.textContent.replace('€', ''))
//   ).reduce((acc, cur) => acc + cur, 0); // getting element values from DOM or form the html files
//   console.log(movUI);

//   const movUI2 = [...document.querySelectorAll('.movements__value')].map(mov =>
//     Number(mov.textContent.replace('€', ''))
//   ); // getting element values from DOM or form the html files like the above code
//   console.log(movUI2);
// });

const accMovs = accounts
  .map(acc => acc.movements)
  .flat()
  .filter(fill => fill > 0)
  .reduce((acc, cur) => acc + cur, 0);
console.log(accMovs);

const accMov = accounts
  .flatMap(mov => mov.movements)
  .filter(fil => fil > 0)
  .reduce((acc, cur) => acc + cur, 0);
console.log(accMov);

const deepcount = accounts
  .flatMap(mov => mov.movements)
  .filter(fil => fil > 1000).length;
console.log(deepcount);

const deepcounts = accounts
  .flatMap(mov => mov.movements)
  .reduce((acc, cur) => (cur > 1000 ? ++acc : acc), 0);
console.log(deepcounts);

const accs = {
  deposite: accounts
    .flatMap(mov => mov.movements)
    .reduce((acc, cur) => (cur > 0 ? acc + cur : acc), 0),
  withdraw: accounts
    .flatMap(mov => mov.movements)
    .reduce((acc, cur) => (cur < 0 ? acc + cur : acc), 0),
};
console.log(accs.deposite, accs.withdraw);

const deepwith = accounts
  .flatMap(mov => mov.movements)
  .reduce(
    (acc, cur) => {
      // cur > 0 ? (acc.diposits += cur) : (acc.wisdrawals += cur);
      acc[cur > 0 ? 'diposits' : 'withdrawals'];
      return acc;
    },
    { diposits: 0, withdrawals: 0 }
  );

console.log(deepwith);

const convertTitleCase = sentense => {
  const exceptions = ['a', 'an', 'the', 'but', 'or', 'on', 'in', 'with'];
  const convertedTitles = sentense
    .toLowerCase()
    .split(' ')
    .map(word =>
      exceptions.includes(word) ? word : word[0].toUpperCase() + word.slice(1)
    )
    .join(' ');

  return convertedTitles;
};

console.log(convertTitleCase('this is a nice title'));
console.log(convertTitleCase('this is a long title but not too long'));
console.log(convertTitleCase('and here is another title with EXAMPLE'));
