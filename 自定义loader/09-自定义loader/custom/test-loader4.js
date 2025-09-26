const { validate } = require('schema-utils');
const data = require('../schema/index.json');
module.exports = function (content) {
  const options = this.getOptions();
  validate(data, options);
  console.log('content', content);

  return content;
};
