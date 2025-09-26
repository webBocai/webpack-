const zlib = require('node:zlib');
const { sources } = require('webpack');
class GizpPlugin {
  apply(compiler) {
    compiler.hooks.compilation.tap('getCompilation', (compilation) => {
      compilation.hooks.processAssets.tapAsync(
        {
          name: 'setGizp',
        },
        (assets, callback) => {
          console.log('assets', assets);
          const ProseFile = Object.keys(assets)
            .filter((filename) => /\.(js|css)$/i.test(filename))
            .map((filename) => {
              return new Promise((resove, reject) => {
                const dataSource = assets[filename].source();
                zlib.gzip(dataSource, (err, data) => {
                  if (err) {
                    return reject(err);
                  }
                  const zipFileName = `${filename}.gzip`;
                  const zipSource = new sources.RawSource(data);
                  compilation.emitAsset(zipFileName, zipSource);
                  resove();
                });
              });
            });
          //   callback();
          Promise.all(ProseFile)
            .then((res) => {
              callback();
            })
            .catch((err) => {
              callback(err);
            });
        }
      );
    });
  }
}
module.exports = GizpPlugin;
