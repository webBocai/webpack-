const htmlPlugin = require('html-webpack-plugin');
const { runtime } = require('webpack');
module.exports = {
  mode: 'development',
  devtool: false,
  entry: './src/index.js',
  output: {
    filename: 'js/[name]-bundle.js',
    clean: true,
    chunkFilename: 'js/[name]-chunk.js',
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

  optimization: {
    runtimeChunk: {
      name: 'runtimeChunk.js',
    },
    chunkIds: 'natural',
    splitChunks: {
      chunks: 'all',
      maxSize: 20000,
      minSize: 10000,
      cacheGroups: {
        vendors: {
          test: /[\\/]node_modules[\\/]/,
          filename: 'js/[id]-vendors.js',
          priority: -10,
        },
        // utils: {
        //   test: /[\\/]utils[\\/]/,
        //   filename: '[id]-utils.js',
        //   priority: 2,
        // },
        common_vendors: {
          test: /[\\/]node_modules[\\/](axios|dayjs)[\\/]/,
          filename: 'js/[id]-axios-dayjs.js',
          priority: 5,
        },
      },
    },
  },
  devServer: {},
  plugins: [
    new htmlPlugin({
      template: './index.html',
    }),
  ],
};
