// import { add } from './shoppingCart.js';
// import { mult, concat } from './shoppingCart.js';

// console.log(add([1, 2, 3, 4]));
// console.log(mult([1, 2, 3, 4]));
// console.log(concat([1, 2, 3, 4]));

// import { mult as mply, concat as cnct } from './shoppingCart.js';
// console.log(mply([1, 2, 3, 4]));
// console.log(cnct([1, 2, 3, 4]));

import * as math from './shoppingCart.js';

console.log(math);

console.log(math.add([1, 2, 3, 4, 5, 6]));
// console.log(math.sac);

import cloneDeep from './node_modules/lodash-es/cloneDeep.js';

const obj = {
  json: [{ name: 'kira' }, { pass: 'abc' }],
  lists: {
    file: 'alkf a',
    code: 14586325,
  },
  status: ['login', 'true'],
};

const copy = Object.assign({}, obj);
console.log(copy);

const clone = cloneDeep(obj);
console.log(clone);
obj.lists.file = 'logout';

if (module.hot) module.hot.accept();
