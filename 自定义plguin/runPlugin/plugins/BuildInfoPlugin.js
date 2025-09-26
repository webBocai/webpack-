const fs = require('node:fs');
class BuildInfoPlugin {
  apply(compiler) {
    compiler.hooks.done.tapAsync('done', (stats, callback) => {
      const statsJson = stats.toJson();
      const outputPath = statsJson.outputPath;

      const data = {
        buildtime: new Date(statsJson.builtAt).toString(),
        webpackVersion: statsJson.version,
        assetlist: statsJson.assets.map((item) => item.name),
      };

      fs.writeFile(`${outputPath}/build-info.json`, JSON.stringify(data), (err) => {
        console.log('err', err);

        callback(err);
      });
    });
  }
}
module.exports = BuildInfoPlugin;
