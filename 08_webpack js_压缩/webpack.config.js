const path = require('node:path');
const htmlwebpackplugin = require('html-webpack-plugin');
const { ProvidePlugin } = require('webpack');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const CompressionPlugin = require('compression-webpack-plugin');
const { PurgeCSSPlugin } = require('purgecss-webpack-plugin');
const SpeedMeasureWebpackPlugin = require('speed-measure-webpack-v5-plugin');
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
const smp = new SpeedMeasureWebpackPlugin();

const webpack = require('webpack');
const glob = require('glob');
const PATHS = {
  src: path.join(__dirname, 'src'),
};
const config = (env) => {
  return {
    mode: 'development',
    entry: './src/index.js',
    devtool: false,
    output: {
      filename: 'bundle.js',
      path: path.resolve(__dirname, 'dist'),
      clean: true,
      // publicPath: 'https://cdn.example.com/assets',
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
        },
      ],
    },
    externals: {
      dayjs: 'dayjs',
      lodash: '_',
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
    optimization: {
      minimize: true,
      usedExports: true,
      minimizer: [
        new TerserPlugin({
          extractComments: false,
          terserOptions: {
            compress: {
              defaults: false,
              unused: true,
            },
            mangle: true,
            keep_fnames: false,
          },
        }),
        new CssMinimizerPlugin({
          parallel: true,
          minimizerOptions: {
            preset: ['advanced', { discardComments: { removeAll: true }, autoprefixer: true }],
          },
        }),
      ],
    },
    profile: true,
    plugins: [
      new MiniCssExtractPlugin({
        filename: 'css/[name].css',
        chunkFilename: 'css/[name].css',
      }),
      new htmlwebpackplugin({
        template: './public/index.html',
        minify: {
          removeComments: true,
          removeEmptyAttributes: true,
          removeScriptTypeAttributes: true,
          removeStyleLinkTypeAttributes: true,
          collapseInlineTagWhitespace: false,
          keepClosingSlash: true,
          collapseWhitespace: true,
          conservativeCollapse: true,
          minifyCSS: true,
          minifyJS: {
            mangle: {
              toplevel: true,
            },
          },
        },
      }),

      new ProvidePlugin({
        axios: ['axios', 'default'],
      }),

      new PurgeCSSPlugin({
        paths: glob.sync(`${PATHS.src}/**/*`, { nodir: true }),
      }),
      new webpack.optimize.ModuleConcatenationPlugin(),
      new CompressionPlugin({
        test: /.(css|js)$/,
        threshold: 300,
        algorithm: 'gzip',
      }),
      new BundleAnalyzerPlugin({
        analyzerPort: 9090,
      }),
    ],
  };
};

// webpack(config, (err, stats) => {
//   if (err) throw err;

//   // 输出基础统计信息
//   console.log(
//     stats.toString({
//       chunks: false, // 隐藏代码块信息
//       colors: true, // 开启彩色输出
//     })
//   );

//   // 获取完整 JSON 数据
//   const statsJson = stats.toJson();
//   console.log('总构建时间:', statsJson.time + 'ms');
// });

module.exports = (env) => {
  const webpackConfig = config(env);
  const cssPluginIndex = webpackConfig.plugins.findIndex(
    (e) => e.constructor.name === 'MiniCssExtractPlugin'
  );
  const cssPlugin = webpackConfig.plugins[cssPluginIndex];
  const configToExport = smp.wrap(webpackConfig);

  configToExport.plugins[cssPluginIndex] = cssPlugin;

  return configToExport;
};
