const path = require('path');
const htmlPlugin = require('html-webpack-plugin');
module.exports = {
  mode: 'development',
  devtool: false,
  entry: './src/index.js',
  output: {
    filename: 'index.js',
    path: path.resolve(__dirname, 'dist'),
  },
  resolveLoader: {
    modules: ['node_modules', './loader'],
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        use: [
          {
            loader: 'remove-console',
            options: {
              log: true,
              info: true,
            },
          },
        ],
      },
    ],
  },
  plugins: [new htmlPlugin()],
};
