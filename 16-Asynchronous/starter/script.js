'use strict';

const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');

///////////////////////////////////////

// const getCountryData = function (country) {
//   const request = new XMLHttpRequest();
//   request.open('GET', `https://restcountries.com/v3.1/name/${country}`);
//   request.send();

//   request.addEventListener('load', function () {
//     const [data] = JSON.parse(this.responseText);
//     console.log(data);

//     const html = `
// <article class="country">
// <img class="country__img" src="${data.flags.svg}" />
// <div class="country__data">
//   <h3 class="country__name">${data.name.common}</h3>
//   <h4 class="country__region">${data.region}</h4>
//   <p class="country__row"><span>👫</span>${(+data.population / 1000000).toFixed(
//     1
//   )}M people</p>
//   <p class="country__row"><span>🗣️</span>${
//     data.languages[Object.keys(data.languages)[0]]
//   }</p>
//   <p class="country__row"><span>💰</span>${
//     data.currencies[Object.keys(data.currencies)[0]].name
//   }</p>
// </div>
// </article>
// `;

//     console.log(data.currencies[Object.keys(data.currencies)].name);

//     countriesContainer.insertAdjacentHTML('beforeend', html);
//     countriesContainer.style.opacity = 1;
//   });
// };

// getCountryData('ethiopia');
// getCountryData('portugal');
// getCountryData('uae');
// getCountryData('usa');
// getCountryData('eritrea');
// getCountryData('canada');

// the newer version of ajax call or promises
// const request = fetch('https://restcountries.com/v3.1/name/ethiopia');
// console.log(request);

///////////////////////////// geocoding/////////////////////////////

const promiseHandler = function (url, errMsg = 'something went wrong') {
  return fetch(url).then(response => {
    if (!response.ok) throw new Error(`${errMsg} (${response.status})`);
    return response.json();
  });
};
const renderCountry = function (data, neighbor = '') {
  const html = `
            <article class="country ${neighbor}">
            <img class="country__img" src="${data.flags.svg}" />
            <div class="country__data">
              <h3 class="country__name">${data.name.common}</h3>
              <h4 class="country__region">${data.region}</h4>
              <p class="country__row"><span>👫</span>${(
                +data.population / 1000000
              ).toFixed(1)}M people</p>
              <p class="country__row"><span>🗣️</span>${
                data.languages[Object.keys(data.languages)[0]]
              }</p>
              <p class="country__row"><span>💰</span>${
                data.currencies[Object.keys(data.currencies)[0]].name
              }</p>
            </div>
            </article>
      `;
  countriesContainer.insertAdjacentHTML('beforeend', html);
  countriesContainer.style.opacity = 1;
};

const renderErr = msg => {
  countriesContainer.insertAdjacentText('beforeend', msg);
  // countriesContainer.style.opacity = 1;
};

const getCountryData = function (country) {
  promiseHandler(
    `https://restcountries.com/v3.1/name/${country}`,
    'country not found'
  )
    .then(datas => {
      renderCountry(datas[0]);
      const neighbor = datas[0].borders;

      if (!neighbor) throw new Error('no neighbour found');
      console.log(datas[0]);
      return promiseHandler(
        `https://restcountries.com/v3.1/alpha/${neighbor[0]}`,
        'country not found'
      );
    })
    .then(neighbors => renderCountry(neighbors[0], 'neighbour'))
    .catch(err => {
      console.error(err);
      renderErr(`oops something went wrong ${err.message}. try again`);
    })
    .finally(final => (countriesContainer.style.opacity = 1));
};

btn.addEventListener('click', () => {
  getCountryData('ethiopia');
});

////////////////// event looping ///////////////////////

// console.log('log to the console');
// setTimeout(() => {
//   console.log('timer to the console');
// }, 0);

// Promise.resolve('promise to the console').then(res => console.log(res));
// Promise.resolve('second promise').then(res => {
//   for (let i = 0; i < 10000; i++) {}
//   console.log(res);
// });
// console.log('last');

///////////// create custom promise//////////////////

// const lotteryPromise = new Promise(function (resolve, reject) {
//   if (Math.random() >= 0.5) resolve('you won the lottery');
//   else reject('you lose');
// });

// lotteryPromise.then(res => console.log(res)).catch(err => console.error(err));

// navigator.geolocation.getCurrentPosition(pos => console.log(pos));

const whereAmI = async function (country) {
  ////// 1st code
  // return await fetch(`https://restcountries.com/v3.1/name/${country}`).then(
  //   res => res.json()
  // );

  ////// 2nd code
  // const res = await fetch(`https://restcountries.com/v3.1/name/${country}`);
  // return res.json();

  ////// 3rd code
  const res = await fetch(`https://restcountries.com/v3.1/name/${country}`);
  const data = await res.json();
  // renderCountry(data[0]);
  // return 'u hu';
};

// whereAmI('ethiopia').then(res => renderCountry(res[0])); // 1st and 2nd code on whereAmI() function

// whereAmI('ethiopia'); // for 3rd code

//////////// the new way of excuting by order /////////////
// (async function () {
//   const cals = await whereAmI('ethiopia');
//   console.log(cals);
//   console.log('hsagjhaskdg');
// })();

////////// all promises at the same time ////////

const get3Countyries = async function (c1, c2, c3) {
  //////////// wait for every promise to end /////////////////
  // const [data] = await fetch(`https://restcountries.com/v3.1/name/${c1}`).then(
  //   res => res.json()
  // );
  // const [data2] = await fetch(`https://restcountries.com/v3.1/name/${c2}`).then(
  //   res => res.json()
  // );
  // const [data3] = await fetch(`https://restcountries.com/v3.1/name/${c3}`).then(
  //   res => res.json()
  // );

  // renderCountry(data);
  // renderCountry(data2);
  // renderCountry(data3);

  //////////// all promises at the same time /////////////////////
  const countryData = val => {
    return fetch(`https://restcountries.com/v3.1/name/${val}`).then(
      response => {
        if (!response.ok) throw new Error(`${errMsg} (${response.status})`);
        return response.json();
      }
    );
  };

  const all = Promise.all([countryData(c1), countryData(c2), countryData(c3)]);
  all.then(res => {
    // console.log(res[0][0]);
    res.forEach(country => {
      renderCountry(country[0]);
    });
  });

  // console.log(all);
};

get3Countyries('ethiopia', 'usa', 'uae');

Promise.any([
  Promise.resolve('success'),
  Promise.reject('ERROR'),
  Promise.resolve('another success'),
])
  .then(res => console.log(res))
  .catch(err => console.error(err));
