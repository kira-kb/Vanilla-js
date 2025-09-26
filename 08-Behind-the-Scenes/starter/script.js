'use strict';

// function names(params) {
//     const age = 2014 - params;
//     console.log(age);
//     console.log(firstName);
//     printage();
//     function printage () {
//         console.log(`year ${params} and age ${age}`);
//     }
// }

// const firstName = 'kira';
// names(1993);

// if(!num) deleteshopping();

// var num = 10;

// function deleteshopping () {
//     console.log('everything is deleted!!!')
// }

// // 'this' keyword is equals to or same as to 'window' 

// if(num === this.num) console.log(true);

// const aman = {
//     name: 'amanueal',
//     year: 1989,
//     calcage: function (){
//         console.log(2014 - this.year);

//         const self = this;

//         const func = function () {
//             console.log(self.name, self.year);

//             const fun = function () {
//                 console.log(self.name)
//             }
//             fun();
//         }
//         func();

//     },
//     greet: () => {
//         console.log(`hey ${this.name}`);
//     }
// };

// aman.calcage();
// aman.greet();
// console.log(this.name);

const amanueal = {
    firstName: 'amanueal',
    lastName: 'bewket',
    age: 25
};

const marriedAman = amanueal;

marriedAman.age = 20;
console.log(amanueal, marriedAman);

const kira = {
    firstName: 'kirubel',
    lastName: 'bewket',
    age: 21
};

const kira2 = Object.assign({}, kira);

console.log(kira, kira2);

kira2.firstName = 'efrata';

console.log(kira2.firstName)