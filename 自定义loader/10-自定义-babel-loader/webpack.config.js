const path = require('path');
module.exports = {
  mode: 'development',
  devtool: false,
  entry: './src/index.js',
  output: {
    filename: 'index.js',
    path: path.join(__dirname, 'dist'),
  },
  resolveLoader: {
    modules: ['node_modules', './custom'],
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        use: [
          {
            loader: 'custom-babel-loader',
            options: {
              // plugins: [
              //   [
              //     '@babel/plugin-proposal-class',
              //     {
              //       loose: true,
              //     },
              //   ],
              //   '@babel/plugin-transform-block-scoping',
              // ],
            },
          },
        ],
      },
    ],
  },
};
