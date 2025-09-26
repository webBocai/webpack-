const tabable = require('tapable');
class Compiler {
  constructor() {
    this.hooks = {
      SyncHook: new tabable.SyncHook(['name', 'age']),
    };
  }
}

const c = new Compiler();
c.hooks.SyncHook.tap('SyncHook1', (name, age) => {
  console.log(name, age);
  return 1;
});
c.hooks.SyncHook.tap('SyncHook2', (name, age) => {
  console.log(name, age);
  return 23;
});

const val = c.hooks.SyncHook.call('zhangsan', 20);
console.log('val', val); // undefined

// c.hooks.SyncHook.call('ls', 20);
