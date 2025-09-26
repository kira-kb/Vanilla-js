/* 'use strict';
const Person = function (firstName, birthYear) {
  this.firstName = firstName;
  this.birthYear = birthYear;
};

console.log(new Person('kirubel', 1993));

console.log(Person.prototype);

Person.prototype.calcAge = function () {
  console.log(2022 - this.birthYear);
};

const kira = new Person('kirubel', 1993);
kira.calcAge();
const aman = new Person('amanueal', 1989);
aman.calcAge();

// ES6 classes

class PersonCl {
  constructor(firstName, birth) {
    this.firstName = firstName;
    this.birth = birth;
  }
  // we can do this to add a method
  calcAge() {
    console.log(2014 - this.birth);
  }
}

// PersonCl.prototype.calcAge = function () {
//   console.log(2014 - this.birth, 'years old');
// }; // instead of doing this we can do the upper code
const kiruv = new PersonCl('kira', 1993);
console.log(kiruv.firstName);

kiruv.calcAge();

class personCl2 {
  constructor(fullName, birthYear) {
    this.fullName = fullName;
    this.birthYear = birthYear;
  }
  get getAge() {
    return 2014 - this.birthYear;
  }
  set fullName(name) {
    if (name.includes(' ')) this._fullName = name;
    else return alert('invalid full name');
  }
  get fullName() {
    return this._fullName;
  }

  static greet() {
    // console.log(this);
    console.log('hey there');
  }
}

const amich = new personCl2('amanueal bewket', 1989);
console.log(amich);
console.log(amich.fullName);
// personCl2.greet = () => {
//   console.log('hey there');
// };
personCl2.greet();

const PersonOc = {
  init(firstName, birthYear) {
    this.birthYear = birthYear;
    this.firstName = firstName;
  },
  calcAge() {
    console.log(2014 - this.birthYear);
  },
};

const efi = Object.create(PersonOc);

efi.init('efrata', 2001);
console.log(efi.firstName);
efi.calcAge();

const Persons = function (firstname, birthYear) {
  this.firstName = firstname;
  this.birthYear = birthYear;
};
Persons.prototype.calcAge = function () {
  console.log(2014 - this.birthYear);
};
const Student = function (firstname, birthYear, course) {
  Persons.call(this, firstname, birthYear);
  this.course = course;
};

Student.prototype = Object.create(Persons.prototype);
Student.prototype.constructor = Student;

Student.prototype.introduce = function () {
  console.log(
    `my name is '${this.firstName}', i'm ${
      2014 - this.birthYear
    } years old and i'm currently studing ${this.course}`
  );
};

const rich = new Student('rahel', 2001, 'computer science');
rich.introduce();
rich.calcAge();

class Prsn {
  constructor(firstName, birthYear) {
    this.firstname = firstname;
    this.birthYear = birthYear;
  }
}

class stdnt extends Prsn {
  constructor(firstName, birthYear, course) {
    //always needs to happen first!
    super(firstName, birthYear);
    // this.course = course;
  }
}

const student1 = new Student('kirubel', 1993, 'c-s');
console.log(student1);
 */

/* const PersonProto = {
  calcAge() {
    console.log(2014 - this.birthYear);
  },

  init(firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
  },
};

const Student = Object.create(PersonProto);
Student.init = function (firstName, birthYear, course) {
  PersonProto.init.call(this, firstName, birthYear);
  this.course = course;
};
const kira = Object.create(Student);
kira.init('kirubel', 1993, 'c-s');
console.log(kira);

kira.calcAge(); */

class Account {
  language = navigator.language;
  #movements = [];

  constructor(owner, currency, pin) {
    this.owner = owner;
    this.currency = currency;
    this.pin = pin;
    // this.language = navigator.language;

    console.log(`thank for openning account ${owner}`);
  }

  getMovenents() {
    return this.#movements;
  }

  diposite(val) {
    this.#movements.push(val);
    return this;
  }

  withdraw(val) {
    this.diposite(-val);
    return this;
  }
}

const acc1 = new Account('kirubel', 'ETB', 1122);

console.log(acc1);

acc1.diposite(1000);
acc1.withdraw(200);
console.log(acc1);

console.log(acc1.pin);
// console.log(acc1.#movements);

acc1
  .diposite(300)
  .diposite(520)
  .withdraw(23156)
  .diposite(300)
  .diposite(520)
  .withdraw(23156);
console.log(acc1.getMovenents());
