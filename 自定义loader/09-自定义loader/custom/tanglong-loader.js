module.exports = (content) => {
  console.log('content', content);

  return content;
};

module.exports.pitch = (remainingRequest, precedingRequest, data) => {
  console.log('pitch1');
};
