const path = require('node:path');

// const MyFirstPlugin = require('./plugins/MyFirstPlugin.js');
// const ConsoleLogPlugin = require('./plugins/ConsoleLogPlugin.js');
const BuildInfoPlugin = require('./plugins/BuildInfoPlugin.js');
const BannerPlugin = require('./plugins/BannerPlugin.js');

module.exports = {
  entry: {
    index: './src/index.js',
    main: './src/main.js',
  },
  mode: 'none',
  output: {
    filename: ['name']['ext'],
    path: path.resolve(__dirname, 'dist'),
  },
  //   plugins: [MyFirstPlugin],
  plugins: [new BannerPlugin(), new BuildInfoPlugin()],
};
