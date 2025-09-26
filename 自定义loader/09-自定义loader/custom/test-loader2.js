// module.exports = (content) => {
//   console.log('test-loader2', content);

//   return content + 'bbb';
// };
// module.exports.pitch = (content) => {
//   console.log('test-loader2');
// };

// module.exports = function (content) {
//   const callback = this.callback;
//   console.log('test-loader2', content);

//   callback(null, content + 'bbb');
// };

module.exports = function (content) {
  const callback = this.async();
  setTimeout(() => {
    console.log('test-loader2', content);
    callback(null, content + 'bbb');
  }, 1500);
};
