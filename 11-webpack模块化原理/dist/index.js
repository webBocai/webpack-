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

  './src/utils/test.js': (__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
    __webpack_require__.r(__webpack_exports__);
    __webpack_require__.d(__webpack_exports__, {
      default: () => __WEBPACK_DEFAULT_EXPORT__,
    });
    const mul = (num1, num2) => {
      return num1 * num2;
    };
    const division = (num1, num2) => {
      return num1 / num2;
    };
    const __WEBPACK_DEFAULT_EXPORT__ = {
      mul,
      division,
    };
  },
};

var __webpack_module_cache__ = {};

function __webpack_require__(moduleId) {
  var cachedModule = __webpack_module_cache__[moduleId];
  if (cachedModule !== undefined) {
    return cachedModule.exports;
  }

  var module = (__webpack_module_cache__[moduleId] = {
    exports: {},
  });

  __webpack_modules__[moduleId](module, module.exports, __webpack_require__);

  return module.exports;
}

__webpack_require__.n = (module) => {
  var getter = module && module.__esModule ? () => module['default'] : () => module;
  __webpack_require__.d(getter, { a: getter });
  return getter;
};

__webpack_require__.d = (exports, definition) => {
  for (var key in definition) {
    if (__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
      Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
    }
  }
};

__webpack_require__.o = (obj, prop) => Object.prototype.hasOwnProperty.call(obj, prop);

__webpack_require__.r = (exports) => {
  if (typeof Symbol !== 'undefined' && Symbol.toStringTag) {
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
  }
  Object.defineProperty(exports, '__esModule', { value: true });
};

var __webpack_exports__ = {};

__webpack_require__.r(__webpack_exports__);
var _utils_format__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__('./src/utils/format.js');
var _utils_format__WEBPACK_IMPORTED_MODULE_0___default = __webpack_require__.n(
  _utils_format__WEBPACK_IMPORTED_MODULE_0__
);

const test = __webpack_require__('./src/utils/test.js');

_utils_format__WEBPACK_IMPORTED_MODULE_0___default().sub(10, 3);
_utils_format__WEBPACK_IMPORTED_MODULE_0___default().sum(2, 3);
test.mul(10, 3);
test.division(2, 3);
