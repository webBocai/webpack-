const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');

class MiniCSSExtractPlugin {
  constructor(options) {
    this.options = options;
  }
  apply(compiler) {
    compiler.hooks.compilation.tap('MiniCSSExtractPlugin', (compilation) => {
      compilation.hooks.processAssets.tap(
        {
          name: 'MyPlugin',
          stage: compilation.PROCESS_ASSETS_STAGE_ADDITIONS, // see below for more stages
        },
        (assets) => {
          const cssPath = [];
          Object.keys(assets).forEach((key) => {
            if (path.extname(key) === '.css') {
              cssPath.push('.' + key);
            }
          });
          console.log(cssPath);

          HtmlWebpackPlugin.getHooks(compilation).beforeEmit.tapAsync(
            'MiniCSSExtractPlugin',
            (data, callback) => {
              const newHTML = data.html.replace(
                '<title>Webpack App</title>',
                `<title>Webpack App</title>${cssPath
                  .map((item) => `<link rel="stylesheet" href="${item}">`)
                  .join('')}`
              );
              data.html = newHTML;
              // console.log('processAssets', assets);
              callback(null, data);
            }
          );
        }
      );
    });
  }
  static loader() {
    return require.resolve('./loader.js');
  }
}

module.exports = MiniCSSExtractPlugin;
