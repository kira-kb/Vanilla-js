"use strict";
// let check = 0;
// const kira = 'good';
// if(kira == 'good') check = 2;

// function cal(num1, num2) {
//     let num3 = num1 + num2;
//     console.log(num3);
// }

// cal(43, 34);

// const input1 = Number(prompt("enter the birth year"));
// const input2 = Number(prompt("enter the current year"));
// const input3 = Number(prompt("enter your age"));

// // function declaration
// function ageCal(year1, year2){
//     const age = year1 > year2 ? year1 - year2 : year2 - year1;
//     return age;
// }
// const ages = ageCal(input1, input2);
// console.log(ages);

// // function expression
// const ageCal2 = function (year1, year2){
//     const age = year1 > year2 ? year1 - year2 : year2 - year1;
//     return age;
// }
// const ages2 = ageCal2(input1, input2);
// console.log(ages2);

// // arrow function
// const ageCal3 = (year1, year2) =>  year1 > year2 ? year1 - year2 : year2 - year1;
// const ages3 = ageCal2(input1, input2);
// console.log(ages3)

// const retirement = year1 => {
//     const cal = year1 <= 60;
//     let cal2 ;
//     if(cal){
//         cal2 = `you have remain ${60 - year1} years`;
//     }else{
//         cal2 = `you are already retired`;
//     }
//     return cal2;
// }
// const age4 = retirement(input3);
// console.log(age4);

// const input3 = Number(prompt("enter your age"));
// const func = function (age){
//     const result = `we aded 4 on ${age} so it will be ${age + 4}`;
//     return result;
// }

// const func2 = function (){
//     const result = `( ${func(input3) } ) it is called from the second function`;
//     return result;
// }

// console.log(func2());

// function fruitCutter(fruit){
//     return fruit * 4;
// }
// function fruitProcessor(fruit, fruit2){
//     const fruitcut = fruitCutter(fruit);
//     const fruitcut2 = fruitCutter(fruit2);
//     const result = `the first fruit is cutted into ${fruitcut} and the second ${fruitcut2} peices`;
//     return result;
// }

// console.log(fruitProcessor(4, 2));

// function ageCal(birthYear){
//     const age = 2014 - birthYear;
//     return age;
// }

// function retirement(name, birthYear){
//     const age = ageCal(birthYear);
//     return `Ato ${name} you have ${age} year remaining to retirement`;
// }

// console.log(retirement("kirubel bewket", 1993));

// const famillies = ['bewket', 'hareg', 'amanueal', 'efrata', 'rahel', ['kirubel', 'amanueal']];
// console.log(famillies);
// console.log(famillies[2]);
// console.log(famillies.length);
// console.log(famillies[famillies.length -1][0]);
// famillies[6] = 'whole famillies';
// console.log(famillies);

// const calcAge = function(birthYear, currentYear){
//     const birzYear = birthYear;
//     const curentYear = currentYear;
//     const age = currentYear - birthYear;
//     const array = [`birthYear = ${birzYear}`, `currentYear = ${curentYear}`, `age = ${age}`];
//     const display = `${array[0]} ${array[1]} ${array[2]}`;
//     return display;
// }
// console.log(calcAge(1993, 2014));

// const array = ['amanueal', 'robel', 'abel'];
// console.log(array);

// // add an elemment
// array.push('kiday'); // push() method it used to add an elemment at the end of the array we can display the added index console.log(array.push('kiday'))
// console.log(array);
// array.unshift('bisrat'); // nushift() method it used to add an elemment at the beginning of the array
// console.log(array);

// // remove an element
// array.pop(); // the opposite of push()
// console.log(array);
// array.shift(); // the opposite of unshift()
// console.log(array);

// console.log(array.indexOf('robel')); // display the index of an element
// console.log(array.includes('kirubel')); // check wether the element is there or not  returns boolean

// // example of includes()
// if(array.includes('amanueal')){
//     console.log("you have a friend called robel");
// }

// const persone = {
//     firstName: 'kirubel',
//     lastName: 'bewket',
//     age: 21,
//     friends: ['amanueal', 'robel', 'abel']
// }

// console.log(persone.friends[0]) ;
// const alerts = prompt("please enter you're enterest");
// console.log(persone[alerts]);
// if (!persone[alerts]){
//     console.log("we don't have this property")
// }

// persone.firstName it is called dot notation
// persone[firstName] it is called bracket notation

// persone.location = 'azezo'; // adding properties with dot notation
// persone['job'] = 'programmer'; // adding properties with bracket notation
// console.log(persone['friends'][2]);

// console.log(`${persone.firstName} has ${persone.friends.length} friends, and his best friend is called ${persone.friends[0]}`);

// const man = {
//     firstName: 'amanueal',
//     lastName: 'bewket',
//     birthYear: 1993,
//     job: 'enginnier',
//     driversLicense : true,
// age: function (birthYear){
//     return 2014 - birthYear;    if we give an index  to the function it will get data from out side the object so we use 'this' keyword
// }

// age: function(){
//     return 2014 - this.birthYear;
// }

//     calcAge: function(){
//         this.age = 2014 - this.birthYear; // in this way we can add an index to the object and call it like other indexs
//         // but we have to call the function first
//          return this.age; // we can delete the return
//     },
//     Summary: function(){
//         const ano = this.driversLicense ? 'a' : 'no';
//         this.getSummary = `${this.firstName} is a ${this.age} years old ${this.job}, and he has ${ano} drivers licence`;
//         return this.getSummary;
//     }
// };
// console.log(man.calcAge());
// console.log(man.age);
// man.Summary();
// console.log(man.getSummary);

// const man = ['amanueal', 'bewket', 'enginnier', 25, ['abi', 'afework', 'eyob']];
// const types = [];
// const types2 = [];

// for(let i = 0; i <= man.length - 1; i++){ // or for(let i = 0; i < man.length; i++){
//     console.log(man[i]);
//     types[i] = typeof(man[i]); // saving data to array
//     types2.push(typeof(man[i])); // saving data to array another way
// }
// console.log(types);
// console.log(types2);

// const years = [1991, 2007, 1969, 2020];
// const element = [];

// for (let i = 0; i < years.length; i++) {
//     element.push(2022 - years[i]);
// }
// console.log(element);

// const man = ['amanueal', 'bewket', 'enginnier', 25, ['abi', 'afework', 'eyob']];

// console.log(man);
// for(let i = 0; i < man.length; i++){
//     if(typeof man[i] !== 'string') continue;// if the value is not string it will break the loop
//     console.log(man[i], typeof man[i]);
// }

// let i = 0;
// while(i <= 10){
//     console.log(i);
//     i++;
// }

let rand = Math.trunc(Math.random() * 6 + 1);

while (rand < 6) {
  console.log(rand);
  rand = Math.trunc(Math.random() * 6 + 1);
}
