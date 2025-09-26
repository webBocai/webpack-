const fs = require('fs');
const path = require('path');
class BuildPlugin {
  apply(compiler) {
    compiler.hooks.compilation.tap('getCompilation', (compilation) => {
      compilation.hooks.buildModule.tap('buildModule', (module) => {
        if (module.resource) {
          const content = fs.readFileSync(module.resource, 'utf-8');
          if (content.includes('// addCountLoader')) {
            module.loaders.unshift({
              loader: path.resolve(__dirname, '../loaders/addCountLoader.js'), // 使用绝对路径
            });
          }
        }
      });
    });
  }
}
module.exports = BuildPlugin;
