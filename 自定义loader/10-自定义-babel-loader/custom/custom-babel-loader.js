const { transform } = require('@babel/core');
const fs = require('fs');
const path = require('path');
module.exports = function (content) {
  const callback = this.async();
  const filePath = path.resolve(__dirname, '../bocai.config1.js');

  let options = this.getOptions();
  if (!options || Object.keys(options).length === 0) {
    const existFile = fs.existsSync(filePath);
    if (!existFile) {
      callback('bocai.config1.js不存在');
    }
    options = require(filePath);
  }
  transform(content, options || {}, (err, result) => {
    if (err) {
      callback(err);
    } else {
      callback(null, result.code);
    }
  });
};
