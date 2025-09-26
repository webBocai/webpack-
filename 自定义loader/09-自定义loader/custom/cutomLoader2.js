module.exports = function (content) {
  console.log('cutomLoader2', content);
  console.log(this.data.someValue); //123
  return content;
};
module.exports.pitch = (remainingRequest, precedingRequest, data) => {
  console.log('remainingRequest2', remainingRequest);
  console.log('precedingRequest2', precedingRequest);
  console.log('data2', data);
  data.someValue = 123;
};
