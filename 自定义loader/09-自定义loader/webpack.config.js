const path = require('path');

module.exports = {
  entry: './src/main.js',
  output: {
    filename: 'bundle.js',
    path: path.join(__dirname, 'dist'),
  },
  resolveLoader: {
    modules: ['node_modules', './custom', './loaders'],
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        use: [
          {
            loader: 'syncLoader1',
            options: {
              name: 'zs',
              age: '18',
            },
          },
        ],
      },
    ],
  },
};
