
const person1 ={
  name: "tasin",
  favFood: 'biriyani',
  sayHello: function (){
    console.log(`Hi! I am ${this.name}`)},
    eat: function(){console.log(`${this.name} is eating ${this.favFood}`)}
};
const person2 ={
  name: "kamrul",
  favFood: 'chicken',
  sayHello: function (){
    console.log(`Hi! I am ${this.name}`)},
    eat: function(){console.log(`${this.name} is eating ${this.favFood}`)}
};

person1.eat();
person2.eat();
