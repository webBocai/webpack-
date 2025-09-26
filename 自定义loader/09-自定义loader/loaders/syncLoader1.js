const { validate } = require('schema-utils');
const schemaJson = require('../schema/index.json');
module.exports = function (content) {
  //   console.log(content);
  //   const callback = this.async();
  //   //   this.callback(null, content, { name: 'zs' }, { name: 'ls' }, { name: 'ww' });
  //   setTimeout(() => {
  //     callback(null, content, { name: 'zs' }, { name: 'ls' }, { name: 'ww' });
  //   }, 3000);
  const options = this.getOptions();
  console.log('options', options);

  validate(schemaJson, options);
  return content;
};
