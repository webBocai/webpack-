const { sources } = require('webpack');
class BannerPlugin {
  constructor(banner) {
    this.banner = banner || '/**2222222**/';
  }
  apply(compiler) {
    compiler.hooks.compilation.tap('getCompilation', (compilation) => {
      compilation.hooks.processAssets.tapAsync(
        {
          name: 'setAssets',
        },
        (state, callback) => {
          const list = Object.keys(state)
            .filter((filename) => /\.js$/.test(filename))
            .map((filename) => {
              return new Promise((resolve) => {
                const oldSources = state[filename];
                const newSources = new sources.ConcatSource(this.banner, oldSources);
                compilation.updateAsset(filename, newSources);
                resolve();
              });
            });
          Promise.all(list).then((res) => {
            callback();
          });
        }
      );
    });
  }
}
module.exports = BannerPlugin;
