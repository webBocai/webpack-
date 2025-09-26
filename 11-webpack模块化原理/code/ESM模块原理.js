// 用户自己写的js源码
var __webpack_modules__ = {
  // 路径作为key  函数作为value
  './src/utils/format.js': (__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    // 添加ESM标识
    __webpack_require__.r(__webpack_exports__);
    // 给__webpack_exports__对象添加 default函数
    __webpack_require__.d(__webpack_exports__, {
      default: () => __WEBPACK_DEFAULT_EXPORT__,
    });
    const sum = (num1, num2) => {
      return num1 + num2;
    };
    const sub = (num1, num2) => {
      return num1 - num2;
    };
    const __WEBPACK_DEFAULT_EXPORT__ = {
      sum,
      sub,
    };
  },
};
// 缓存
var __webpack_module_cache__ = {};
// 创建一个导入函数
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
  // 去用户源码中去引入
  __webpack_modules__[moduleId](module, module.exports, __webpack_require__);

  return module.exports;
}

__webpack_require__.d = (exports, definition) => {
  for (var key in definition) {
    // 判断definition对象在自身上是否有该属性;和 exports对象自身上是否有该属性
    if (__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
      // 给该对象添加属性 并使用get 方法拦截
      Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
    }
  }
};
// 判断该对象在自身上是否有该属性
__webpack_require__.o = (obj, prop) => Object.prototype.hasOwnProperty.call(obj, prop);

__webpack_require__.r = (exports) => {
  // 1. 判断环境是否支持 Symbol 和 Symbol.toStringTag
  if (typeof Symbol !== 'undefined' && Symbol.toStringTag) {
    // 2. 给模块添加 [Symbol.toStringTag] 标识
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
  }
  // 3. 给模块添加 __esModule 标识
  Object.defineProperty(exports, '__esModule', { value: true });
};

var __webpack_exports__ = {};

__webpack_require__.r(__webpack_exports__);
var _utils_format__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__('./src/utils/format.js');

console.log((0, _utils_format__WEBPACK_IMPORTED_MODULE_0__.sub)(10, 3));
console.log((0, _utils_format__WEBPACK_IMPORTED_MODULE_0__.sum)(2, 3));
