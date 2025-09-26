// BannerPlugin.js

// 注意：我们需要从 webpack 中引入 Compilation
const { Compilation, sources } = require('webpack');
const fs = require('node:fs');
const path = require('node:path');
const util = require('util');
const readFilePromise = util.promisify(fs.readFile);
class BannerPlugin {
  apply(compiler) {
    compiler.hooks.compilation.tap('BannerPlugin', (compilation) => {
      compilation.hooks.processAssets.tapAsync(
        {
          name: 'BannerPlugin',
          stage: Compilation.PROCESS_ASSETS_STAGE_REPORT,
        },
        (assets, callback) => {
          console.log(2);

          this.assets = assets;
          let txt = '';
          // const promises = Object.keys(assets)
          //   .filter((filename) => /\.js$/.test(filename))
          //   .map((filename) => {
          //     return new Promise((resove) => {
          //       const oldSource = assets[filename];
          //       if (txt) {
          //         const newSource = new sources.ConcatSource(txt, oldSource);
          //         compilation.updateAsset(filename, newSource);
          //         resove();
          //         return;
          //       }
          //       readFilePromise(path.resolve(__dirname, '../copyright.txt'), 'utf-8').then((res) => {
          //         txt = res.replace('*/', '666 \n */');
          //         const newSource = new sources.ConcatSource(txt, oldSource);
          //         compilation.updateAsset(filename, newSource);
          //         resove();
          //       });
          //     });
          //   });
          // Promise.all(promises).then(() => {
          //   callback();
          // });
          readFilePromise(path.resolve(__dirname, '../copyright.txt'), 'utf-8').then((res) => {
            Object.keys(assets).forEach((filename) => {
              if (/\.js$/.test(filename)) {
                const originalSource = assets[filename];
                const newSource = new sources.ConcatSource(originalSource, res.replace('*/', '666 \n */'));
                compilation.updateAsset(filename, newSource);
              }
            });
            callback();
          });
        }
      );
    });
  }
}

module.exports = BannerPlugin;
