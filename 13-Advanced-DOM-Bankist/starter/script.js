'use strict';

///////////////////////////////////////
// Modal window

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');

const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnsOpenModal.forEach(cur => cur.addEventListener('click', openModal));

// for (let i = 0; i < btnsOpenModal.length; i++)
//   btnsOpenModal[i].addEventListener('click', openModal);

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

const header = document.querySelector('.header');

const message = document.createElement('div');
message.classList.add('cookie-message');
message.innerHTML =
  'We use cookied for improved functionality and analytics. <button class="btn btn--close-cookie">Got it!</button>';

header.append(message);

// deletting item
document
  .querySelector('.btn--close-cookie')
  .addEventListener('click', () => message.remove());

// style
message.style.backgroundColor = '#37383d';
message.style.width = '120%';

// console.log(getComputedStyle(message)); // gets css code on external css files and returns an object
// console.log(getComputedStyle(message).height); // getting single property value

// message.style.height =
//   Number.parseFloat(getComputedStyle(message).height, 10) + 40 + 'px'; // increasing height of element

// document.documentElement.style.setProperty('--color-primary', 'gray'); // changing css variables value on external css, '--color-primary' is a variable name

// const link = document.querySelector('.twitter-link');
// console.log(link.href);
// console.log(link.getAttribute('href'));

// dataset attributes
// console.log(link.dataset.version); // on html dataset is declare like data-'any thing u want' = "... value" if >=2 hifen use camelCase

// // classes
// link.classList.add('a', 'b'); // add multiple classes
// link.classList.remove('a', 'b'); // remove multiple classes
// link.classList.toggle('a');
// link.classList.contains('a');
// link.className = 'kira'; // don't use this to set class name b/c it'll overright the others

// document.addEventListener('click', () => {
//   window.scrollTo({
//     top: 1000, //scroll vertically 1000
//     left: 0, // scroll horizontaly 0
//     behavior: 'smooth',
//   });
// });

// smooth scrolling
const btnScroll = document.querySelector('.btn--scroll-to');
const section1 = document.querySelector('#section--1');

btnScroll.addEventListener('click', e => {
  // this is the older way of scrolling , calculating manualy were to scroll
  // const sec1 = section1.getBoundingClientRect();

  // window.scrollTo({
  //   top: sec1.y + window.pageYOffset,
  //   left: sec1.x + window.pageXOffset,
  //   behavior: 'smooth',
  // });

  // the newwer way is
  section1.scrollIntoView({ behavior: 'smooth' });
});

const h1 = document.querySelector('h1');

// h1.addEventListener('mouseenter', e => {
//   alert('every thing is gonna be alright');
// });

// attaching event handler(listener)
// h1.onmouseenter = () => {
//   alert('the old and another way of attachign event listener');
// }; // an other way of attaching event listener, the older way of attaching so by this handler method we cant add multiple events and cant remove

// let bool = false;
// const alerth1 = () => {
//   alert('the best and another way of attachign event listener');
//   // h1.removeEventListener('mouseenter', alerth1); // listenes for once
// };

// h1.addEventListener('mouseenter', alerth1);

// setTimeout(() => h1.removeEventListener('mouseenter', alerth1), 3000); // disable listener aftef 3 seconds

// little fun with it
// const randomInt = (min, max) =>
//   Math.floor(Math.random() * (max - min + 1) + min);

// const randomColor = `rgb(${randomInt(0, 255)}, ${randomInt(
//   0,
//   255
// )}, ${randomInt(0, 255)})`;

// console.log(randomColor);

// document.body.style.backgroundColor = randomColor;

//smooth scrolling for links in easy code by parrent html
document.querySelector('.nav__links').addEventListener('click', function (e) {
  e.preventDefault();
  const id = document.querySelector(e.target.getAttribute('href'));
  // console.log(id);

  // check if it contains a class nav__link
  if (e.target.classList.contains('nav__link'))
    id.scrollIntoView({ behavior: 'smooth' });
});

// DOM traversing
// going downwards: child
// console.log(h1.querySelectorAll('.highlight')); // selecting child elements from h1 element
// console.log(h1.childNodes); // returns an obj & gives everithing even comment
// console.log(h1.children); // only elements in h1 element
// h1.firstElementChild.style.color = 'white'; // selects the 1st child from h1
// h1.lastElementChild.style.color = 'orangered';

// going upward: parents
// console.log(h1.parentNode); // selects every thing like child node
// console.log(h1.parentElement); // selects the parent element

// // h1.closest('.header'); // it finds the first element with a class name of 'header' & it is like 'query selector' so it selects by ('#', '.', tagName)
// h1.closest('.header').style.background = 'var(--gradient-secondary)'; // ue can use a css variable if it was declared in the css file

// // going sideways: siblings
// console.log(h1.previousElementSibling); //an element before selected element
// console.log(h1.nextElementSibling); // an element after selected element / we can call them brothers in same perent

const tabs = document.querySelectorAll('.operations__tab');
const tabsContainer = document.querySelector('.operations__tab-container');
const tabsContent = document.querySelectorAll('.operations__content');

tabsContainer.addEventListener('click', function (e) {
  const clicked = e.target.closest('.operations__tab'); // whene ever we click on the tabsContainer 'clisest()' method will select by the given class name

  // guard clouse
  if (!clicked) return; // if the click is not a button close the function

  //activate tabs
  tabs.forEach(el => el.classList.remove('operations__tab--active'));

  clicked.classList.add('operations__tab--active');

  // activate contents
  tabsContent.forEach(cont =>
    cont.classList.remove('operations__content--active')
  );

  const actv = clicked.dataset.tab;

  document
    .querySelector(`.operations__content--${actv}`)
    .classList.add('operations__content--active');
});

// nav fade animation
const nav = document.querySelector('.nav');

const handleHover = function (e) {
  if (e.target.classList.contains('nav__link')) {
    const link = e.target;
    const siblings = link.closest('.nav').querySelectorAll('.nav__link');
    const logo = link.closest('.nav').querySelector('img');

    siblings.forEach(el => {
      if (el !== link) el.style.opacity = this;
    });
    logo.style.opacity = this;
  }
};

// nav.addEventListener('mouseover', function (e) {
//   // whene cursor hovers on the element
//   handleHover(e, 0.5);
// });

// nav.addEventListener('mouseout', function (e) {
//   // whene cursor leaves the element
//   handleHover(e, 1);
// });

// mach more cleaner than than the upper code
// passing "arguments" to event handler
nav.addEventListener('mouseover', handleHover.bind(0.5)); // at this time the "this" keyword will be the number that we passed through ".bind()" method
nav.addEventListener('mouseout', handleHover.bind(1));

// sticky navigation
// const cordinates = section1.getBoundingClientRect();
// window.addEventListener('scroll', () => {
//   // we have to use the "scroll" event on "window"

//   if (window.scrollY > cordinates.top) nav.classList.add('sticky');
//   else nav.classList.remove('sticky');
// });

// sticky navigation: intersection observer api
// const obsFunc = function (entries, observer) {
//   // entries.forEach(entry => console.log(entry));
// };

// const obsObj = {
//   root: null,
//   threshold: [0, 0.2],
// };
// const observer = new IntersectionObserver(obsFunc, obsObj);

// observer.observe(section1);

// const header = document.querySelector('.header');

const navHeight = nav.getBoundingClientRect().height;

const callback = function (entries) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) nav.classList.add('sticky');
    else nav.classList.remove('sticky');
  });
};

const options = {
  threshold: 0,
  rootMargin: `-${navHeight}px`,
};

const headerObserver = new IntersectionObserver(callback, options);

headerObserver.observe(header);

// reveal section

const allSections = document.querySelectorAll('.section');

const revealSection = function (entries, observer) {
  const [entry] = entries;
  if (!entry.isIntersecting) return;
  entry.target.classList.remove('section--hidden');
  observer.unobserve(entry.target);
};

const sectionObserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.15,
});

allSections.forEach(section => {
  // section.classList.add('section--hidden');
  sectionObserver.observe(section);
});

// lazy-loading image
const imgTargets = document.querySelectorAll('img[data-src]');

const lazyLoad = (entries, observer) => {
  const [entry] = entries;
  if (!entry.isIntersecting) return;
  entry.target.src = entry.target.dataset.src;
  entry.target.addEventListener('load', () => {
    // "load" means when the img loades the images we change 'src' of the img
    entry.target.classList.remove('lazy-img');
  });
  observer.unobserve(entry.target);
};

const imgObserver = new IntersectionObserver(lazyLoad, {
  threshold: 0,
  rootMargin: '200px',
});

imgTargets.forEach(img => imgObserver.observe(img));

// slider
const slider = function () {
  const dotContainer = document.querySelector('.dots');

  const slides = document.querySelectorAll('.slide');

  const slideLeft = document.querySelector('.slider__btn--left');
  const slideRight = document.querySelector('.slider__btn--right');

  let curSlide = 0;
  const maxSlide = slides.length - 1;

  const createDots = () => {
    slides.forEach((_, index) => {
      dotContainer.insertAdjacentHTML(
        'beforeend',
        `<button class="dots__dot" data-slide="${index}"></button>`
      );
    });
  };

  // const dots = document.querySelectorAll('.dots__dot');
  const activateDot = function (slide) {
    document
      .querySelectorAll('.dots__dot')
      .forEach(slide => slide.classList.remove('dots__dot--active'));

    document
      .querySelector(`.dots__dot[data-slide="${slide}"]`)
      .classList.add('dots__dot--active');
  };

  const goToSlide = goto => {
    slides.forEach((slide, index) => {
      slide.style.transform = `translateX(${100 * (index - goto)}%)`;
    });
    activateDot(goto);
  };

  const init = function () {
    createDots(); // creating dots
    goToSlide(0); // implementing the upper code
  };
  init(); // initialisation

  const previous = () => {
    curSlide--;
    if (curSlide < 0) curSlide = maxSlide;
    goToSlide(curSlide);
  };

  const next = () => {
    if (curSlide === maxSlide) curSlide = 0;
    else curSlide++;
    goToSlide(curSlide);
  };

  slideLeft.addEventListener('click', previous);
  slideRight.addEventListener('click', next);

  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') next();
    else if (e.code === 'ArrowLeft') previous();
  });

  // dots

  dotContainer.addEventListener('click', function (e) {
    if (e.target.classList.contains('dots__dot')) {
      const slide = e.target.dataset.slide;
      goToSlide(slide);
    }
  });
};

slider();
