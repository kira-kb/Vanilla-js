'use strict';

function hide() {
  document.querySelector('.modal').classList.add('hidden');
  document.querySelector('.overlay').classList.add('hidden');
}

function show() {
  document.querySelector('.modal').classList.remove('hidden');
  document.querySelector('.overlay').classList.remove('hidden');
}

document.querySelector('.btn').addEventListener('click', e => {
  e.preventDefault();
  hide();
});

document.querySelector('p').addEventListener('click', () => {
  // e.preventDefault();
  show();
});

document.querySelector('.overlay').addEventListener('click', () => {
  hide();
});

// selecting elements
// console.log(document.documentElement);
// console.log(document.head);

// selecting by class name

// it selects the first element that has a class name of 'btn'
document.querySelector('.btn');

// it selects all element that has a class name 'btn', returns Nodelist
document.querySelectorAll('.btn');

// it selects all element that has a class name 'btn', returns HTMLCollection
document.getElementsByClassName('btn');

// Nodelist it is not updated HTMLCollection will be updated eg a button deleted from UI if it is selected by 'querySelectorAll' it is not gonna change & if it is selected by 'getElementsByClassName' it will be updated both of them are like an array

// selecting by ID

// it selects the first element that has ID of 'btn'
document.querySelector('#btn');

// it selects all element that has ID 'btn', returns Nodelist
document.querySelectorAll('#btn');

// it selects all element that has ID 'btn', returns HTMLCollection
document.getElementById('btn');

// selecting by tag name
document.querySelector('button');

document.querySelectorAll('button'); // Nodelist

document.getElementsByTagName('button'); // HTMLCollection

// inserting and creating an element
const otherLorem = document.createElement('div'); // creating an element
otherLorem.classList.add('lorem'); // setting class name to 'lorem'
otherLorem.textContent = 'good to know inserting elements to the DOM';

const insElem = document.querySelector('form'); // selecting element to insert
insElem.prepend(otherLorem); // prepend at the top as a child of selected element
// insElem.append(otherLorem); // append at the bottom as a child of selected element

//to display 1 element in multiple place we have to copy so we use the 'cloneNode(true)' keyword

insElem.append(otherLorem.cloneNode(true));

insElem.before(otherLorem.cloneNode(true)); // inserting element before the selecter element
insElem.after(otherLorem.cloneNode(true)); // inserting element after the selecter element

// deletting element from the DOM

otherLorem.remove(); // selected element .remove() it will delete the element

document.querySelectorAll('.lorem').forEach(cur => cur.remove());

console.log(insElem.style.backgroundColor); // for inline css styles

// document.querySelector('.color').addEventListener('click', () => {
//   document.querySelector('.overlay').style.backgroundColor = `${
//     document.querySelector('.color').value
//   }`;
// });

// document.body.style.color = bg;
// overlay

// attributes
const color = document.querySelector('.color');
console.log(color.name); // for norma html attributes
console.log(color.getAttribute('customAttribute')); // for custom attributes
color.setAttribute('color__type', 'we don care'); // set attribute ('attribute','value')

//eg on attributes
const count = document.querySelector('.count');
const timer = setInterval(cb => {
  const con = +count.getAttribute('num') - 1;
  count.setAttribute('num', con);
  count.textContent = `${con}%`;
  if (con === 0) {
    clearInterval(timer);
    show();
  }
}, 50);
