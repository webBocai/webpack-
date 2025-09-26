const path = require('path');
// const GizpPlugin = require('./plugins/GizpPlugin.js');
const ClearPlugin = require('./plugins/ClearPlugin.js');

module.exports = {
  mode: 'none',
  entry: {
    index: './src/index.js',
    main: './src/main.js',
  },
  output: {
    filename: ['name']['ext'],
    path: path.resolve(__dirname, 'dist'),
  },
  plugins: [new ClearPlugin()],
};
