"use strict";
const temp = [17, 21, 23];
const temp2 = [12, 5, -5, 0, 4];

const printForcast = function (arr) {
    let temp = '';
  for (let i = 0; i < arr.length; i++) {
    temp += `...${arr[i]} in ${i+1} days`;
  }
  temp +='...';
  return temp;
};
console.log(printForcast(temp));