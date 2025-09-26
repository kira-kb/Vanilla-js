'use strict';
// // https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lng}&apiKey=9009c83d73134158a05789d10ef84e66

// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');

// const renderCountry = function (datas) {
//   const [data] = datas;
//   const html = `
//                       <article class="country ">
//                       <img class="country__img" src="${data.flags.svg}" />
//                       <div class="country__data">
//                         <h3 class="country__name">${data.name.common}</h3>
//                         <h4 class="country__region">${data.region}</h4>
//                         <p class="country__row"><span>👫</span>${(
//                           +data.population / 1000000
//                         ).toFixed(1)}M people</p>
//                         <p class="country__row"><span>🗣️</span>${
//                           data.languages[Object.keys(data.languages)[0]]
//                         }</p>
//                         <p class="country__row"><span>💰</span>${
//                           data.currencies[Object.keys(data.currencies)[0]].name
//                         }</p>
//                       </div>
//                       </article>
//                 `;
//   countriesContainer.insertAdjacentHTML('beforeend', html);
//   countriesContainer.style.opacity = 1;
// };

// const whereAmI = function (lat, lng) {
//   fetch(
//     `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lng}&apiKey=9009c83d73134158a05789d10ef84e66`
//   )
//     .then(response => {
//       if (response.status == 403)
//         throw new Error("don't reload the page too fast");
//       return response.json();
//     })
//     .then(data => {
//       if (!data.features[0].properties.city)
//         throw new Error(" couldn't find the country");
//       console.log(
//         `u r in ${data.features[0].properties.city}, ${data.features[0].properties.country}`
//       );

//       return fetch(
//         `https://restcountries.com/v3.1/name/${data.features[0].properties.country}`
//       );
//       //   console.log(data.features[0].properties);
//     })
//     .then(response => response.json())
//     .then(data => renderCountry(data))
//     .catch(err => console.error(`oops something went wrong ${err.message}`));
// };

// btn.addEventListener('click', () => {
//   whereAmI(52.508, 13.381);
//   //   whereAmI(14.8, 48);
// });

// // TEST COORDINATES 1: 52.508, 13.381 (Latitude, Longitude)
// // TEST COORDINATES 2: 19.037, 72.873
// // TEST COORDINATES 2: -33.933, 18.474

/////////////////// challange 2 ///////////////////

const images = document.querySelector('.images');

const wait = function (timer) {
  return new Promise(resolve => setTimeout(resolve, timer * 1000));
};

// wait(2)
//   .then(() => {
//     console.log('jxhmzvc');
//     return wait(2);
//   })
// .then(() => console.log('jxhmzvc'));

const createImage = function (imgPath) {
  return new Promise((resolve, reject) => {
    const img = document.createElement('img');
    img.src = imgPath;
    // if (imgPath) {
    //   img.src = imgPath;

    //   wait(2)
    //     .then(() => {
    //       img.style.display = 'block';
    //       resolve(img);
    //       return wait(2);
    //     })
    //     .then(() => (img.style.display = 'none'));
    // } else reject(new Error('image not found'));

    img.addEventListener('load', () => {
      images.append(img);
      resolve(img);
    });

    img.addEventListener('error', () => {
      reject(new Error('image not found'));
    });
  });
};

// createImage('img/img-1.jpg')
//   .then(res => {
//     images.insertAdjacentElement('beforeend', res);
//     return createImage('img/img-2.jpg');
//   })
//   .then(res => {
//     images.insertAdjacentElement('beforeend', res);
//     return createImage('img/img-3.jpg');
//   })
//   .then(res => {
//     images.insertAdjacentElement('beforeend', res);
//   })
//   .catch(err => console.error(err));

// let currentImg;
// createImage('img/img-1.jpg')
//   .then(img => {
//     currentImg = img;
//     return wait(2);
//   })
//   .then(() => {
//     currentImg.style.display = 'none';
//     return createImage('img/img-2.jpg');
//   })
//   .then(img => {
//     currentImg = img;
//     return wait(2);
//   })
//   .then(() => {
//     currentImg.style.display = 'none';
//     return createImage('img/img-3.jpg');
//   })
//   .then(img => {
//     currentImg = img;
//     return wait(2);
//   })
//   .then(() => {
//     currentImg.style.display = 'none';
//   })
//   .catch(err => console.error(err));

const loadeNPause = async function (imgPath, imgPath2, imgPath3) {
  let img1 = await createImage(imgPath);
  await wait(2);
  img1.style.display = 'none';
  await wait(2);

  let img2 = await createImage(imgPath2);
  await wait(2);
  img2.style.display = 'none';
  await wait(2);

  let img3 = await createImage(imgPath3);
  await wait(2);
  img3.style.display = 'none';
  // await wait(2);
};

// const loadAll = async function (...imgpath) {
//   const [imgArr] = imgpath;
//   const imgs = Promise.all([
//     imgArr.map(async a => {
//       const img = await createImage(a);
//       img.classList.add('parallel');
//     }),
//   ]);
//   // console.log(imgs);
// };

const loadAll = async function (imgArr) {
  const imgs = imgArr.map(async img => await createImage(img));
  const items = await Promise.all(imgs);
  // console.log(items);
  items.map(img => img.classList.add('parallel'));

  // const d = Promise.all(imgArr.map(async img => await createImage(img)));
  // d.then(res => res.map(img => img.classList.add('parallel')));
  // console.log(d);
};

// loadeNPause('img/img-1.jpg', 'img/img-2.jpg', 'img/img-3.jpg');
loadAll(['img/img-1.jpg', 'img/img-2.jpg', 'img/img-3.jpg']);
