const dayjs = require('dayjs');
const htmlPlugin = require('html-webpack-plugin');
const { optimize } = require('webpack');
module.exports = {
  mode: 'development',
  devtool: false,
  entry: {
    index: {
      import: './src/index.js',
      dependOn: ['axiosShared', 'dayjs'],
      filename: 'js/newindex.js',
    },
    main: {
      import: './src/main.js',
      dependOn: 'dayjs',
      filename: 'js/main.js',
    },
    test: {
      import: './src/test.js',
      dependOn: ['axiosShared', 'dayjs'],
      filename: 'js/test.js',
    },
    dayjs: {
      import: ['dayjs'],

      filename: 'js/dayjs.js',
    },
    axiosShared: {
      import: 'axios',

      filename: 'js/axiosShared.js',
    },
  },
  output: {
    filename: '[name]-bundle.js',
    clean: true,
  },
  optimization: {
    runtimeChunk: 'single',
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: 'babel-loader',
      },
    ],
  },
  plugins: [
    new htmlPlugin({
      template: './index.html',
    }),
  ],
};
