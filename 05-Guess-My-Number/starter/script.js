'use strict';

let rand = Math.trunc(Math.random() * 20) + 1;
let i = 20;
let h = 0;

const check = function (guess) {
  if (!guess) {
    document.querySelector('.message').textContent = 'no number';
    document.querySelector('.score').textContent = i;
  } else if (rand > guess) {
    document.querySelector('.message').textContent = 'too low';
    i--;
    document.querySelector('.score').textContent = i;
  } else if (rand < guess) {
    document.querySelector('.message').textContent = 'too high';
    i--;
    document.querySelector('.score').textContent = i;
  } else if (rand === guess) {
    document.querySelector('.message').textContent = 'correct number';
    document.querySelector('.score').textContent = i;
    document.querySelector('.number').style.width = '30rem';
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').textContent = rand;
    if (i > h) {
      h = i;
      document.querySelector('.highscore').textContent = h;
    }
  }
};
document.querySelector('.check').addEventListener('click', function () {
  const numb = Number(document.querySelector('.guess').value);
  console.log(numb);
  check(numb);
  if (i < 1) {
    document.querySelector('.score').textContent = 0;
    document.querySelector('.message').textContent = 'you lost the game';
    document.querySelector('.number').textContent = rand;
  }
});

document.querySelector('.again').addEventListener('click', function () {
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.message').textContent = 'Start guessing...';
  document.querySelector('.number').textContent = '?';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.guess').value = '';
  rand = Math.trunc(Math.random() * 20) + 1;
  i = 20;
  document.querySelector('.score').textContent = i;
});
