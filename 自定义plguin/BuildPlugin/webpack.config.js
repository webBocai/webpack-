const path = require('node:path');
// const BuildPlugin = require('./plugins/BuildPlugin');
const AddCommentPlugin = require('./plugins/addPlugin');

module.exports = {
  mode: 'none',
  entry: {
    index: './src/index.js',
  },
  output: {
    filename: ['name']['ext'],
    path: path.resolve(__dirname, 'dist'),
  },
  plugins: [new AddCommentPlugin()],
};
