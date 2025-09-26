const path = require('node:path');
const { sources, Compilation } = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
class MiniCssExtractPlugin {
  apply(compiler) {
    compiler.hooks.compilation.tap('getCompilation', (compilation) => {
      // if (compilation.compiler.isChild()) {
      //   // 如果是子编译，就直接返回，不做任何事情
      //   return;
      // }
      compilation._MY_CSS_PLUGIN_MODULES = [];
      compilation.hooks.processAssets.tap(
        {
          name: 'set',
          stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONS,
        },
        () => {
          const cssSources = compilation._MY_CSS_PLUGIN_MODULES.map((item) => {
            console.log(item.content);

            const matchResult = item.content.match(/`(.*?)`/s);
            let content = matchResult ? matchResult[1] : '';
            console.log(content);

            return content;
          });

          const dirname = path.dirname(compilation._MY_CSS_PLUGIN_MODULES[0].identifier.split('src')[1]);
          console.log(dirname);

          let cssContent = cssSources.join('\n');
          const RawSource = new sources.RawSource(cssContent);
          const filename = `${dirname}//main.css`;
          compilation.emitAsset(filename, RawSource);
          const hooks = HtmlWebpackPlugin.getHooks(compilation);

          hooks.beforeAssetTagGeneration.tapAsync(
            'MyCssExtractPlugin', // 插件名，用于调试
            (data, cb) => {
              // "data" 对象里包含了即将被处理的资源信息
              // 比如 data.assets.css 是一个包含所有 CSS 文件路径的数组

              // 在这里添加我们自己的 CSS 文件
              data.assets.css.push(`${path.join('./', filename)}`); // 假设我们的文件名是 main.css

              // 完成后调用回调函数
              cb(null, data);
            }
          );
        }
      );
    });
  }
  static get loader() {
    return path.resolve(__dirname, './loaders/minicssLoader.js');
  }
}

module.exports = MiniCssExtractPlugin;
