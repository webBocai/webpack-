const path = require('node:path');
// const RunPlugin = require('./plugins/runPlugins.js');
// const BuildInfoPlugin = require('./plugins/BuildInfoPlugin.js');
// const BannerPlugin = require('./plugins/BannerPlugin.js');
// const DeployPlugin = require('./plugins/DeployPlugin.js');
const MyPlugin = require('./plugins/buildModule');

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
  // plugins: [new BuildInfoPlugin()],
  // plugins: [new BannerPlugin()],
  // plugins: [
  //   new RunPlugin({
  //     version: '25.14.0',
  //   }),
  // ],
  plugins: [new MyPlugin()],
};
