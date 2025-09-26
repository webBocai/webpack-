const path = require('path');
const emitAssetPlugins = require('./plugins/emitAsset-plugins');
const SimpleBannerPlugin = require('./plugins/SimpleBannerPlugin');
module.exports = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    filename: 'index.js',
    path: path.resolve(__dirname, 'dist'),
  },
  plugins: [new emitAssetPlugins(), new SimpleBannerPlugin()],
};
