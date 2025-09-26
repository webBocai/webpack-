// module.exports = (content) => {
//   console.log('test-loader3', content);

//   return content + 'aaa';
// };
// module.exports.pitch = (content) => {
//   console.log('test-loader3');
// };

// module.exports = function (content) {
//   const callback = this.callback;
//   console.log('test-loader3', content);

//   callback(null, content + 'aaa');
// };

module.exports = function (content) {
  const callback = this.async();
  setTimeout(() => {
    console.log('test-loader3', content);

    callback(null, content + 'aaa');
  }, 1000);
};
