var __webpack_modules__ = {
  './src/utils/format.js': (module) => {
    const sum = (num1, num2) => {
      return num1 + num2;
    };
    const sub = (num1, num2) => {
      return num1 - num2;
    };
    module.exports = {
      sum,
      sub,
    };
  },
};
// 创建缓存
var __webpack_module_cache__ = {};
// 创建 require
function __webpack_require__(moduleId) {
  var cachedModule = __webpack_module_cache__[moduleId];
  // 判断缓存里面是否有值
  if (cachedModule !== undefined) {
    return cachedModule.exports;
  }
  // 没有值创建一个 exports
  var module = (__webpack_module_cache__[moduleId] = {
    exports: {},
  });
  //   去用户源码中去引入
  __webpack_modules__[moduleId](module, module.exports, __webpack_require__);

  return module.exports;
}

const { sub, sum } = __webpack_require__('./src/utils/format.js');
console.log(sub(10, 3));
console.log(sum(2, 3));
