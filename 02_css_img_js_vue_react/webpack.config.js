const { options } = require('less');
const path = require('node:path');
const { VueLoaderPlugin } = require('vue-loader/dist/index');
console.log('222', path.resolve(__dirname, './src'));

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: 'index.js',
    // assetModuleFilename: 'img/[name].[hash:6].[ext]',
  },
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
        parser: {
          dataUrlCondition: {
            maxSize: 200 * 200,
          },
        },
        generator: {
          filename: 'asset/imgs/[name].[hash:6].[ext]',
        },
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf|svg)$/,
        type: 'asset',
        generator: {
          filename: 'asset/fonts/[name].[hash:6].[ext]',
        },
      },
      {
        test: /\.txt$/,
        type: 'asset/source',
        generator: {
          filename: 'txt/[name].[hash:6].[ext]',
        },
      },
      {
        test: /\.(vue)$/, // 处理 .vue 和 .vue.tsx
        loader: 'vue-loader',
        // options: {
        //   compilerOptions: {
        //     // 若使用 Vue 3，需要配置此选项
        //     compatConfig: { MODE: 2 }, // Vue 2 兼容模式（如使用 Vue 3）
        //   },
        // },
      },

      {
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              [
                '@babel/preset-react', // ✅ 仅 React JSX
                { runtime: 'automatic' },
              ],
            ],
          },
        },
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx', '.vue', '.tsx', '.mjs', '.json', '.cjs', '.ts'],
    alias: {
      '@': path.resolve(__dirname, './src'),
      components: path.resolve(__dirname, './src/components'),
      page: path.resolve(__dirname, './src/page'),
    },
    mainFiles: ['index'],
  },
  plugins: [new VueLoaderPlugin()],
};
