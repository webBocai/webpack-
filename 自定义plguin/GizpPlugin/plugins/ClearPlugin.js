const fs = require('node:fs');
class ClearPlugin {
  apply(compiler) {
    compiler.hooks.run.tap('setRun', (info) => {
      const path = info.options.output.path;
      fs.rmdirSync(path, { recursive: true });
    });
  }
}

module.exports = ClearPlugin;
