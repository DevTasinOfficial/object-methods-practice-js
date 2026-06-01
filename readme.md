# Object Methods Practice (JavaScript)

This project demonstrates how to create JavaScript objects with properties and methods.  
It highlights the use of `this` inside functions to access object-specific values.

## 🚀 Features
- Define objects with properties (`name`, `favFood`)
- Add methods (`sayHello`, `eat`) to interact with object data
- Show how different objects can share similar methods

## 📂 Example Code

```js
const person1 = {
  name: "Tasin",
  favFood: "biriyani",
  sayHello: function () {
    console.log(`Hi! I am ${this.name}`);
  },
  eat: function () {
    console.log(`${this.name} is eating ${this.favFood}`);
  }
};

const person2 = {
  name: "Kamrul",
  favFood: "chicken",
  sayHello: function () {
    console.log(`Hi! I am ${this.name}`);
  },
  eat: function () {
    console.log(`${this.name} is eating ${this.favFood}`);
  }
};

person1.eat(); // Output: Tasin is eating biriyani
person2.eat(); // Output: Kamrul is eating chicken
