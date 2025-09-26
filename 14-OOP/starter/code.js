'use strict';

// function Car(speed) {
//   this.speed = speed;
// }

// Car.prototype.acceleret = function () {
//   this.speed += 10;
//   console.log(`${this.speed}Km/h`);
// };
// Car.prototype.break = function () {
//   this.speed -= 5;
//   console.log(`${this.speed}Km/h`);
// };

// const bmw = new Car(120);

// bmw.acceleret();
// bmw.break();

// const mercedes = new Car(95);
// mercedes.break();
// mercedes.acceleret();

// class Car {
//   constructor(make, speed) {
//     this.speedUS = speed;
//     this.make = make;
//   }

//   get speedUS() {
//     return this.speed / 1.6 + 'mi/h';
//   }

//   set speedUS(speed) {
//     this.speed = speed;
//   }

//   break() {
//     return (this.speed -= 5) / 1.6 + 'mi/h';
//   }

//   speedUp() {
//     return (this.speed += 5) / 1.6 + 'mi/h';
//   }
// }

// const ford = new Car(120);
// ford.speedUS = 400;
// console.log(ford.speedUS);

// ford.break();
// console.log(ford.speedUS);
// ford.speedUp();
// console.log(ford.speedUS);

/* function Car(make, speed, battery) {
  this.speed = speed;
  this.make = make;
  this.battery = battery;
}

Car.prototype.acceleret = function () {
  this.speed += 10;
  console.log(`${this.speed}Km/h`);
};

Car.prototype.break = function () {
  this.speed -= 5;
  console.log(`'${this.make}' going at ${this.speed}Km/h`);
};

const EV = function (make, speed, battery) {
  Car.call(this, make, speed);
  this.battery = battery;
};

EV.prototype = Object.create(Car.prototype);
EV.prototype.constructor = EV;

EV.prototype.chargeBattery = function (chargeTo) {
  this.battery = chargeTo;
  console.log(`battery has been ${this.battery} charged`);
};

EV.prototype.acceleret = function () {
  this.speed += 20;
  this.battery -= 1;
  console.log(
    `'${this.make}' going at ${this.speed} km/h, with a charge of ${this.battery}%`
  );
};

const tesla = new EV('tesla', 120, 23);
tesla.acceleret();
tesla.chargeBattery(90);
tesla.break();
tesla.acceleret(); */

class CarCl {
  constructor(make, speed) {
    this.make = make;
    this.speed = speed;
  }

  accelerate() {
    console.log(`${this.make} is going at ${(this.speed += 10)} km/h`);
    return this;
  }

  break() {
    console.log(`${this.make} is going at ${(this.speed -= 5)} km/h`);
    return this;
  }
}

class EVCl extends CarCl {
  #battery;
  constructor(make, speed, battery) {
    super(make, speed);
    this.#battery = battery;
  }

  chargeBattery(chargeTo) {
    this.#battery = chargeTo;
    console.log(`battery has been ${this.#battery} charged`);
    return this;
  }
}

const rivian = new EVCl('rivian', 120, 23);
rivian.chargeBattery(10).chargeBattery(1200).accelerate().break();
