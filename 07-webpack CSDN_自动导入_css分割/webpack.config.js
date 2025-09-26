const path = require('node:path');
const htmlwebpackplugin = require('html-webpack-plugin');
const { ProvidePlugin } = require('webpack');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const bundleAnalyzer = require('webpack-bundle-analyzer');
module.exports = {
  mode: 'production',
  entry: './src/index.js',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    // publicPath: 'https://cdn.example.com/assets',
    clean: true,
  },

  module: {
    rules: [
      {
        test: /.(png|gif|jpe?g|svg)$/,
        type: 'asset/resource',
      },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, 'css-loader'],
        // use: ['css-loader'],
      },
    ],
  },
  externals: {
    dayjs: 'dayjs',
    lodash: '_',
    // axios: 'axios',
  },
  devServer: {
    proxy: [
      {
        context: ['/api'],
        target: 'https://www.baidu.com',
        changeOrigin: true,
        pathRewrite: {
          '^/api': '',
        },
      },
    ],
  },
  plugins: [
    new htmlwebpackplugin({
      template: './public/index.html',
    }),
    new ProvidePlugin({
      axios: 'axios',
    }),
    new MiniCssExtractPlugin({
      filename: 'css/[name]-[hash:6].css',
      chunkFilename: 'css/[name]-[hash:6].chunk.css',
    }),
    // 打包分析图
    // new bundleAnalyzer.BundleAnalyzerPlugin({
    //   analyzerPort: 5555,
    // }),
  ],
};
