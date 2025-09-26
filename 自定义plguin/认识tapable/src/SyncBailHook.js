const tabable = require('tapable');
class Compiler {
  constructor() {
    this.hooks = {
      SyncBailHook: new tabable.SyncBailHook(['name', 'age']),
    };
  }
}

const c = new Compiler();
c.hooks.SyncBailHook.tap('SyncBailHook1', (name, age) => {
  console.log(name, age);
});
c.hooks.SyncBailHook.tap('SyncBailHook2', (name, age) => {
  console.log(name, age);
  // return 'SyncBailHook2';
});

c.hooks.SyncBailHook.tap('SyncBailHook3', (name, age) => {
  console.log(name, age);
});

const returnedValue = c.hooks.SyncBailHook.call('zhangsan', 20);
console.log('returnedValue', returnedValue);
