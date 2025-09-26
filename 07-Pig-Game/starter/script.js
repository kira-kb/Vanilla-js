'use strict';

const dices = document.querySelector('.dice');
const btnNewGame = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const score1 = document.getElementById('score--0');
const score2 = document.getElementById('score--1');
const currentScore1 = document.getElementById('current--0');
const currentScore2 = document.getElementById('current--1');
const player1 = document.querySelector('.player--0');
const player2 = document.querySelector('.player--1');

let cScore, scores, playing, activePlayer;

const init = function () {
  cScore = 0;
  scores = [0, 0];
  playing = true;
  activePlayer = 0;

  playing = true;
  score2.textContent = 0;
  score1.textContent = 0;
  currentScore1.textContent = 0;
  currentScore2.textContent = 0;

  dices.classList.add('hidden');
  player1.classList.remove('player--winner');
  player2.classList.remove('player--winner');
  player1.classList.add('player--active');
  player2.classList.remove('player--active');
  document.getElementById(`name--${activePlayer}`).textContent = `player ${
    activePlayer === 0 ? 1 : 2
  }`;
};

init();

const switchPlayer = function () {
  cScore = 0;
  document.getElementById(`current--${activePlayer}`).textContent = cScore;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player1.classList.toggle('player--active');
  player2.classList.toggle('player--active');
};

btnRoll.addEventListener('click', function () {
  if (playing) {
    const dice = Math.trunc(Math.random() * 6) + 1;
    dices.classList.remove('hidden');
    dices.src = `dice-${dice}.png`;
    if (dice !== 1) {
      cScore += dice;
      document.getElementById(`current--${activePlayer}`).textContent = cScore;
    } else {
      switchPlayer();
    }
  }
});

btnHold.addEventListener('click', function () {
  if (playing) {
    scores[activePlayer] += cScore;
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];
    if (scores[activePlayer] >= 100) {
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');

      document.getElementById(`name--${activePlayer}`).textContent +=
        '🔥🔥wins!!!';
      dices.classList.add('hidden');
      playing = false;
    } else {
      switchPlayer();
    }
  }
});

btnNewGame.addEventListener('click', init);
