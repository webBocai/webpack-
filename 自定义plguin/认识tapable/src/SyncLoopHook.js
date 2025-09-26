const tabable = require('tapable');
class Compiler {
  constructor() {
    this.hooks = {
      SyncLoopHook: new tabable.SyncLoopHook(['name', 'age']),
    };
  }
}

const c = new Compiler();
let count = 0;
let count1 = 0;

c.hooks.SyncLoopHook.tap('SyncHook1', (name, age) => {
  count++;
  if (count < 3) {
    console.log('执行SyncHook1');
    return true;
  }
  console.log('SyncHook1', name, age);
});
c.hooks.SyncLoopHook.tap('SyncHook2', (name, age) => {
  count1++;
  if (count1 < 5) {
    console.log('执行SyncHook2');

    return true;
  }
  console.log('SyncHook2', name, age);
});

c.hooks.SyncLoopHook.call('zhangsan', 20);

console.log(`SyncHook1 一共执行了 ${count} 次, SyncHook2 一共执行了 ${count1} 次。`);
