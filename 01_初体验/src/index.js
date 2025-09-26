const a = 10;
console.log(a);
function b() {
  console.log('b');
}
b();
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const person = new Person('John', 30);

console.log(person);
