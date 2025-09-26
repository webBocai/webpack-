const fs = require('fs');
class CleanWebapckplugin {
  apply(compiler) {
    compiler.hooks.beforeRun.tapAsync('CleanWebapckplugin', (compilation, callback) => {
      const filepath = compilation.options.output.path;
      if (fs.existsSync(filepath)) {
        fs.rmSync(filepath, { recursive: true });
      }
      callback();
    });
  }
}

module.exports = CleanWebapckplugin;
