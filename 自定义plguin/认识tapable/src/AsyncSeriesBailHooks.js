const tapable = require('tapable');

class Compiler {
  constructor() {
    this.hooks = {
      AsyncSeriesBailHook: new tapable.AsyncSeriesBailHook(['name', 'age']),
    };
  }
}

const c = new Compiler();

c.hooks.AsyncSeriesBailHook.tapPromise('AsyncSeriesBailHook2', (name, age) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(name, age);
      resolve(undefined);
    }, 3000);
  });
});
c.hooks.AsyncSeriesBailHook.tapPromise('AsyncSeriesBailHook1', (name, age) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(name, age);
      resolve(1);
    }, 2000);
  });
});
c.hooks.AsyncSeriesBailHook.tapPromise('AsyncSeriesBailHook3', (name, age) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(name, age);
      resolve(3);
    }, 500);
  });
});
c.hooks.AsyncSeriesBailHook.promise('zhangsan', 20).then((res) => {
  console.log('res', res);
});
