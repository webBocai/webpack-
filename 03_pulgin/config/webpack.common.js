const path = require('node:path');
const { VueLoaderPlugin } = require('vue-loader/dist/index');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const htmlPlugin = require('html-webpack-plugin');
const { DefinePlugin } = require('webpack');
module.exports = {
  mode: 'development',
  context: path.resolve(__dirname),
  entry: '../src/index.js',
  module: {
    rules: [
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader', 'postcss-loader'],
      },
      {
        test: /\.less$/,
        use: ['style-loader', 'css-loader', 'postcss-loader', 'less-loader'],
      },
      {
        test: /.(jpg|png|gif|jpe?g|svg)$/,
        type: 'asset',
        generator: {
          filename: 'img/[name].[hash:6][ext]',
        },
        parser: {
          dataUrlCondition: {
            maxSize: 287 * 1024,
          },
        },
      },
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
      {
        test: /.vue$/,
        loader: 'vue-loader',
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx', '.vue', '.tsx', '.mjs', '.json', '.cjs', '.ts'],
    alias: {
      '@': path.resolve(__dirname, '../src'),
      components: path.resolve(__dirname, '../src/components'),
      page: path.resolve(__dirname, '../src/page'),
    },
  },
  plugins: [
    new VueLoaderPlugin(),
    new htmlPlugin({ template: '../public/index.html', title: 'webpack' }),
    new DefinePlugin({
      BASE_URL: "'../public'",
    }),
  ],
};
