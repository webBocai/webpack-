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

// 第三个 tap (2000ms, 应该 bail 值 3)
useTapable.hooks.AsyncParallelBailHook.tapPromise('TapForCb3_Promise', (name, age) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`LOG FROM TAP PROMISE FOR CB(3) (2000ms) - name: ${name}, age: ${age}`);
      resolve(undefined);
    }, 1000);
  });
});
// 第二个 tap (1000ms, 应该 bail 值 2) - 这个应该最先完成并胜出
useTapable.hooks.AsyncParallelBailHook.tapPromise('TapForCb2_Promise', (name, age) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`LOG FROM TAP PROMISE FOR CB(2) (1000ms) - name: ${name}, age: ${age}`);
      resolve(2);
    }, 500);
  });
});

// 第一个 tap (5000ms, 应该 bail 值 1)
useTapable.hooks.AsyncParallelBailHook.tapPromise('TapForCb1_Promise', (name, age) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`LOG FROM TAP PROMISE FOR CB(1) (5000ms) - name: ${name}, age: ${age}`);
      // 对于 tapPromise，直接 resolve 值即可 bail
      resolve(1);
    }, 5000);
  });
});

// 调用钩子使用 .promise() 方法
console.log('调用 AsyncParallelBailHook (Promise 版本)...');
useTapable.hooks.AsyncParallelBailHook.promise('LS', 21)
  .then((result) => {
    // 当任何一个 tap bail (resolve 非 undefined 值) 时，这个 .then 就会被调用
    // result 就是第一个成功 bail 的 tap resolve 的值
    console.log('--- Promise .then() 执行 ---');
    // 我们期望 result 是 2，因为 TapForCb2_Promise (1000ms) 应该最先 bail
    console.log('钩子成功执行，Bail 值为:', result);
  })
  .catch((error) => {
    // 如果某个 tap reject 一个 error
    console.log('--- Promise .catch() 执行 ---');
    console.error('钩子执行出错:', error);
  });
