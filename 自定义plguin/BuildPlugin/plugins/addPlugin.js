const { sources } = require('webpack');
class AddCommentPlugin {
  apply(compiler) {
    compiler.hooks.compilation.tap('getCompilation', (compilation) => {
      compilation.hooks.processAssets.tapAsync(
        {
          name: 'setPros',
        },
        (assets, callback) => {
          //   console.log(assets);
          const PromiseAssets = Object.keys(assets)
            .filter((fileName) => /.js$/.test(fileName))
            .map((fileName) => {
              return new Promise((resolve) => {
                const content = new sources.ConcatSource('/**你好呀张三！！！**/\n\n', assets[fileName]);
                compilation.updateAsset(fileName, content);
                resolve();
              });
            });
          Promise.all(PromiseAssets).then((res) => {
            callback();
          });
        }
      );
    });
  }
}
module.exports = AddCommentPlugin;
