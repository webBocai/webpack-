const tabable = require('tapable');

class Tabable {
  constructor() {
    this.hooks = {
      // 创建一个新的 AsyncParallelBailHook 实例
      AsyncParallelBailHook: new tabable.AsyncParallelBailHook(['name', 'age']),
    };
  }
}
const useTapable = new Tabable();

useTapable.hooks.AsyncParallelBailHook.tapAsync('AsyncParallelBailHook1', (name, age, callback) => {
  setTimeout(() => {
    callback(undefined);
  }, 1000);
});
useTapable.hooks.AsyncParallelBailHook.tapAsync('AsyncParallelBailHook2', (name, age, callback) => {
  setTimeout(() => {
    callback(null, { name: 'ls', age });
  }, 800);
});
useTapable.hooks.AsyncParallelBailHook.tapAsync('AsyncParallelBailHook3', (name, age, callback) => {
  setTimeout(() => {
    callback(null, { name: 'ww', age });
  }, 500);
});

const a = useTapable.hooks.AsyncParallelBailHook.callAsync('zhangsan', 20, (err, result) => {
  console.log('end', result);
});
