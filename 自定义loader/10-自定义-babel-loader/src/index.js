const message = 'hello wrold';
console.log('message', message);

const userInfo = (name, age) => {
  console.log(name, age);
};

userInfo('zhangsan', 18);
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  tall() {
    console.log('你好世界！');
  }
}

const p1 = new Person('zhangsan', 18);
p1.tall();
