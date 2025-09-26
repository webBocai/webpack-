const path = require('path');
const CleanWebapckplugin = require('./plugins/clean-webpack-plugins');
module.exports = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    filename: 'index.js',
    path: path.resolve(__dirname, 'dist'),
  },
  plugins: [new CleanWebapckplugin()],
};
