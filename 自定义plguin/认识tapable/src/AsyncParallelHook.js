const tabable = require('tapable');

class Tabable {
  constructor() {
    this.hooks = {
      AsyncParallelHook: new tabable.AsyncParallelHook(['name', 'age']),
    };
  }
}
const useTapable = new Tabable();
useTapable.hooks.AsyncParallelHook.tapAsync('AsyncParallelHook1', (name, age, cb) => {
  setTimeout(() => {
    console.log('AsyncParallelHook1', name, age);
    cb(null, { name, age });
  }, 1000);
});
useTapable.hooks.AsyncParallelHook.tapAsync('AsyncParallelHook2', (name, age, cb) => {
  setTimeout(() => {
    console.log('AsyncParallelHook2', name, age);
    cb(null, { name, age });
  }, 1000);
});
useTapable.hooks.AsyncParallelHook.tapAsync('AsyncParallelHook3', (name, age, cb) => {
  setTimeout(() => {
    console.log('AsyncParallelHook3', name, age);
    cb(null, { name, age });
  }, 1000);
});
useTapable.hooks.AsyncParallelHook.callAsync('zhangsan', 20, (err, result) => {
  console.log('end', err, result);
});
