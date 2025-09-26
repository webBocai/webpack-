const { Compilation, sources } = require('webpack');
class BuildInfoPlugin {
  apply(compiler) {
    compiler.hooks.compilation.tap('getCompilation', (compilation) => {
      //   console.log(compilation);
      compilation.hooks.processAssets.tap(
        {
          name: 'assets',
          stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL,
        },
        () => {
          console.log(44);

          const time = new Date().toString();
          compilation.emitAsset('build-info.txt', new sources.RawSource(time));
        }
      );
    });
  }
}
module.exports = BuildInfoPlugin;
