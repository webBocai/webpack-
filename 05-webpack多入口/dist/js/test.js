"use strict";
(self["webpackChunkentry"] = self["webpackChunkentry"] || []).push([["test"],{

/***/ "./src/test.js":
/*!*********************!*\
  !*** ./src/test.js ***!
  \*********************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! axios */ "./node_modules/axios/lib/axios.js");
/* harmony import */ var dayjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! dayjs */ "./node_modules/dayjs/dayjs.min.js");
/* harmony import */ var dayjs__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(dayjs__WEBPACK_IMPORTED_MODULE_0__);


var format = function format(date, _format) {
  return dayjs__WEBPACK_IMPORTED_MODULE_0___default()(date).format(_format);
};
var dateTime = format(new Date(), 'YYYY-MM-DD HH:mm:ss');
console.log('main', dateTime);
axios__WEBPACK_IMPORTED_MODULE_1__["default"].get('http://localhost:3000/test').then(function (res) {
  return console.log(res);
});

/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["axiosShared","dayjs"], function() { return __webpack_exec__("./src/test.js"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);