const tabable = require('tapable');

class Tabable {
  constructor() {
    this.hooks = {
      AsyncSeriesWaterfallHook: new tabable.AsyncSeriesWaterfallHook(['name', 'age']),
    };
  }
}
const useTapable = new Tabable();
useTapable.hooks.AsyncSeriesWaterfallHook.tapPromise('AsyncParallelHook1', (name, age) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('AsyncParallelHook1', name, age);
      resolve(2);
    }, 3000);
  });
});
useTapable.hooks.AsyncSeriesWaterfallHook.tapPromise('AsyncParallelHook1', (name, age) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('AsyncParallelHook2', name, age);
      resolve(3);
    }, 2000);
  });
});
useTapable.hooks.AsyncSeriesWaterfallHook.tapPromise('AsyncParallelHook1', (name, age) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('AsyncParallelHook3', name, age);
      resolve(66);
    }, 1000);
  });
});
useTapable.hooks.AsyncSeriesWaterfallHook.promise('zhangsan', 20).then((res) => {
  console.log('end', res);
});
