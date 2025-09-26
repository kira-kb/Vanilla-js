// console.log('exporting');

export const add = function (num) {
  let sum = 0;
  num.forEach(i => (sum += i));
  return sum;
};

const mult = function (num) {
  let mult = 1;

  num.forEach(i => (mult *= i));
  return mult;
};

const concat = function (str) {
  let fun = '';
  str.forEach(i => (fun += i));
  return fun;
};

export { mult, concat };
// export { mult as ml, concat as ct };

// export const res = await fetch('https://jsonplaceholder.typicode.com/posts');

// export const sac = await res.json();
