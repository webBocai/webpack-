const tabable = require('tapable');
class Compiler {
  constructor() {
    this.hooks = {
      SyncWaterfallHook: new tabable.SyncWaterfallHook(['name', 'age']),
    };
  }
}

const c = new Compiler();
c.hooks.SyncWaterfallHook.tap('1', (name, age) => {
  console.log(name, age);
  return 1;
});
c.hooks.SyncWaterfallHook.tap('2', (name, age) => {
  console.log('2', name, age);
  // return 'SyncWaterfallHook2';
});

c.hooks.SyncWaterfallHook.tap('3', (name, age) => {
  console.log('接收上一个返回值', name, age);
});

const returnedValue = c.hooks.SyncWaterfallHook.call('zhangsan', 20);
console.log('returnedValue', returnedValue);
