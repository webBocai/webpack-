const path = require('path');
const htmlWebpack = require('html-webpack-plugin');
module.exports = {
  entry: './src/index.js',
  mode: 'development',
  devtool: 'source-map',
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
        test: /\.txt$/,
        loader: 'raw-loader',
      },
      {
        test: /\.(png|svg|jpg|gif)$/,
        loader: 'file-loader',
        options: {
          limtSize: 3,
          unit: 'kb',
          fileName: 'assets/[name]-[hash:6].[ext]',
        },
      },
    ],
  },
  plugins: [new htmlWebpack()],
};
