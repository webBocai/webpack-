const path = require('path');
const htmlWebpackPlugin = require('html-webpack-plugin');
module.exports = {
  mode: 'development',
  entry: './src/index.ts',
  devtool: false,
  output: {
    filename: 'build.js',
    path: path.resolve(__dirname, 'dist'),
  },
  resolve: {
    extensions: ['.js', '.ts'],
  },
  module: {
    rules: [
      {
        test: /\.(ts|js)$/,
        exclude: /node_modules/,
        use: [
          {
            loader: 'babel-loader',
          },
        ],
      },
    ],
  },
  devServer: {
    static: [
      {
        directory: path.join(__dirname, 'public'),
        publicPath: '/',
        watch: true,
      },
      {
        directory: path.join(__dirname, 'content'),
        publicPath: '/js',
        watch: true,
      },
    ],
    port: 9000,
    host: '0.0.0.0',
    hot: false,
    liveReload: false,
    historyApiFallback: true,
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
    new htmlWebpackPlugin({
      template: './index.html',
    }),
  ],
};
