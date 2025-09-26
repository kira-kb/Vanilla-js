'use strict';

const openModal = document.querySelectorAll('.show-modal');
const modal = document.querySelector('.modal');
const closeModal = document.querySelector('.close-modal');
const overlay = document.querySelector('.overlay');
const cmodal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};
const omodal = function () {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

for (let i = 0; i < openModal.length; i++) {
  openModal[i].addEventListener('click', omodal);
}
closeModal.addEventListener('click', cmodal); // no neede ()'s b/c it runs whene page opens
overlay.addEventListener('click', cmodal); // cmodal() ont on event listener

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !(modal.classList.contains('hidden'))) {
    cmodal();
  }
});
