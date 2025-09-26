const { VueLoaderPlugin } = require('vue-loader/dist/index');
const path = require('node:path');
module.exports = {
  entry: './src/main.js', // 入口文件 默认是 ./src/index.js
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'index.js',
  },
  module: {
    rules: [
      {
        test: /\.vue$/,
        use: ['babel-loader', 'vue-loader'],
      },
      {
        test: /\.jsx$/,
        loader: 'babel-loader',
      },
    ],
  },
  plugins: [new VueLoaderPlugin()],
};
