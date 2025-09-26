// module.exports = (content) => {
//   console.log('content1', content);

//   return content;
// };
// module.exports.pitch = () => {
//   console.log('test-loader1');
// };

// module.exports = function (content) {
//   const callback = this.callback;
//   console.log('test-loader1', content);
//   callback(null, content);
// };

module.exports = function (content) {
  const callback = this.async();
  setTimeout(() => {
    console.log('test-loader1', content);
    callback(null, content);
  }, 2000);
};
