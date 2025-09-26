const fs = require('node:fs');
const path = require('node:path');
class DeployPlugin {
  apply(compiler) {
    compiler.hooks.done.tapAsync('done', (stats, callback) => {
      const statsJson = stats.toJson();
      const outputPath = statsJson.outputPath;

      fs.cp(outputPath, path.resolve(__dirname, '../copydist'), { recursive: true }, (err) => {
        callback(err);
      });
    });
  }
}
module.exports = DeployPlugin;
