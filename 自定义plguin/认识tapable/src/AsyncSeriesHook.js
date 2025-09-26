const tabable = require('tapable');
class Tabable {
  constructor() {
    this.hooks = {
      AsyncSeriesHook: new tabable.AsyncSeriesHook(['name', 'age']),
    };
  }
}

const useTapable = new Tabable();

useTapable.hooks.AsyncSeriesHook.tapAsync('AsyncSeriesHook1', (name, age, cb) => {
  setTimeout(() => {
    console.log(name, age);
    cb();
  }, 1000);
});
useTapable.hooks.AsyncSeriesHook.tapAsync('AsyncSeriesHook1', (name, age, cb) => {
  console.log(name, age);
  cb();
});
useTapable.hooks.AsyncSeriesHook.callAsync('zhangsan', 20, () => {
  console.log('end');
});
