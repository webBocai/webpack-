const { SyncLoopHook } = require('tapable');

// 模拟一个编译器，它有两个插件，需要多次处理才能稳定下来
let plugin1Runs = 0;
let plugin2Runs = 0;

// 1. 创建一个 Loop 钩子
const compilerHook = new SyncLoopHook(['options']);

// 2. 订阅钩子
compilerHook.tap('Plugin1', (options) => {
  console.log('Plugin1 执行...');
  plugin1Runs++;
  if (plugin1Runs < 3) {
    console.log('Plugin1: 还有工作要做，请求下一轮循环。\n');
    return true; // <-- 返回非 undefined，触发循环
  }
  console.log('Plugin1: 工作完成！');
  // 返回 undefined，表示本插件已完成
});

compilerHook.tap('Plugin2', (options) => {
  console.log('Plugin2 执行...');
  plugin2Runs++;
  if (plugin2Runs < 5) {
    console.log('Plugin2: 还有工作要做，请求下一轮循环。\n');
    return true; // <-- 返回非 undefined，触发循环
  }
  console.log('Plugin2: 工作完成！');
});

// 3. 触发钩子
compilerHook.call({});
console.log(`\n编译完成！Plugin1 一共执行了 ${plugin1Runs} 次, Plugin2 一共执行了 ${plugin2Runs} 次。`);
