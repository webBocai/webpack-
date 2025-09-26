const path = require('path');
const htmlWebpack = require('html-webpack-plugin');
module.exports = {
  entry: './src/index.ts',
  output: {
    filename: 'index.js',
    path: path.resolve(__dirname, 'dist'),
  },
  resolveLoader: {
    modules: ['node_modules', 'loader'],
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx|ts|tsx)$/,
        loader: 'ts-loader',
      },
    ],
  },
  plugins: [new htmlWebpack()],
};
