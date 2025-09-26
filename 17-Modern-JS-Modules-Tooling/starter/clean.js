const budget = Object.freeze([
  { value: 250, description: 'Sold old TV 📺', user: 'jonas' },
  { value: -45, description: 'Groceries 🥑', user: 'jonas' },
  { value: 3500, description: 'Monthly salary 👩‍💻', user: 'jonas' },
  { value: 300, description: 'Freelancing 👩‍💻', user: 'jonas' },
  { value: -1100, description: 'New iPhone 📱', user: 'jonas' },
  { value: -20, description: 'Candy 🍭', user: 'matilda' },
  { value: -125, description: 'Toys 🚂', user: 'matilda' },
  { value: -1800, description: 'New Laptop 💻', user: 'jonas' },
]);

const spendingLimits = Object.freeze({
  jonas: 1500,
  matilda: 100,
});

const getLimit = limit => spendingLimits?.[limit] ?? 0;
const addExpense = function (status, value, description, user = 'jonas') {
  // if (!user) user = 'jonas';
  const cleanUser = user.toLowerCase();

  // let lim;
  // if (spendingLimits[user]) {
  //   lim = spendingLimits[user];
  // } else {
  //   lim = 0;
  // }

  // const limit = spendingLimits[user] ? spendingLimits[user] : 0;

  // if (value <= limit) {
  //   budget.push({ value: -value, description: description, user: user });
  // }
  // return [...status, { value: -value, description, user: cleanUser }];
  // return value <= getLimit(cleanUser)
  // ? budget.push({ value: -value, description, user })
  // : status;
};
addExpense(10, 'Pizza 🍕');
addExpense(100, 'Going to movies 🍿', 'Matilda');
addExpense(200, 'Stuff', 'Jay');
console.log(budget);

const check = function () {
  for (const el of budget) {
    // let lim;
    // if (spendingLimits[el.user]) {
    //   lim = spendingLimits[el.user];
    // } else {
    //   lim = 0;
    // }

    // const limit = spendingLimits?.[el.user] ?? 0;

    if (el.value < -getLimit(el.user)) el.flag = 'limit';
  }
};
check();

console.log(budget);

const bigExpenses = function (limit) {
  // let output = '';
  // for (const el of budget) {
  // if (el.value <= -limit) {
  //   output += el.description.slice(-2) + ' / '; // Emojis are 2 chars
  // }
  // }

  let output = budget
    .filter(entry => entry.value <= -limit)
    .map(entry => entry.description.slice(-2))
    .join(' / ');
  // budget.map(el =>
  //   el.value <= -limit ? (output += `${el.description.slice(-2)} /`) : ''
  // );
  // // .slice(0, -2);
  // output = output.slice(0, -2); // Remove last '/ '
  console.log(output);
};

bigExpenses(1000);
