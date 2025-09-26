// SimpleBannerPlugin.js

class SimpleBannerPlugin {
  constructor(options = {}) {
    // 插件接收一个选项对象，其中必须包含 'banner' 字符串
    if (!options.banner || typeof options.banner !== 'string') {
      this.banner = '测试99999';
    } else {
      this.banner = options.banner;
    }
  }

  apply(compiler) {
    const pluginName = this.constructor.name;

    // 从 compiler.webpack.sources 获取 ConcatSource
    // ConcatSource 用于将多个源（比如字符串和其他 Source 对象）连接成一个新的 Source 对象
    // 这对于在文件头部或尾部添加内容非常有用，且比直接字符串拼接更高效、更安全（例如处理 SourceMap）
    const { ConcatSource } = compiler.webpack.sources;

    // 挂载到 compilation 钩子，当一个新的编译开始时触发
    compiler.hooks.compilation.tap(pluginName, (compilation) => {
      // compilation 对象代表了一次完整的编译过程

      // 挂载到 processAssets 钩子，这个钩子在资源即将被写入输出目录之前执行，
      // 专门用于对资源进行最终处理（如添加、修改、删除）。
      compilation.hooks.processAssets.tap(
        {
          name: pluginName,
          // 定义处理阶段，确保我们的插件在合适的时机运行。
          // Webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONS 适用于添加新内容。
          // 对于修改现有内容，可以根据需要在不同阶段操作。
          // STAGE_SUMMARIZE 通常比较靠后，确保大部分其他处理已完成。
          stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_SUMMARIZE,
        },
        (assets) => {
          // assets 是一个对象，键是文件名，值是对应的 Source 对象。
          // 例如：{ 'bundle.js': SourceObject, 'styles.css': SourceObject }

          // 遍历所有即将输出的资源
          for (const filename in assets) {
            // 确保只处理对象自身的属性，而不是原型链上的
            if (Object.prototype.hasOwnProperty.call(assets, filename)) {
              // 我们只给 JavaScript 文件添加横幅
              if (filename.endsWith('.js')) {
                // 获取原始文件的 Source 对象
                const originalSource = assets[filename];

                // 创建一个新的 ConcatSource 实例
                // 它将我们的横幅文本、一个换行符和原始文件内容连接起来
                const newSource = new ConcatSource(
                  this.banner, // 横幅文本
                  '\n', // 在横幅和原始代码之间加一个换行
                  originalSource // 原始文件的内容
                );

                // 使用新的 Source 对象更新 compilation 中的资源
                // 这会替换掉原始的资源内容
                compilation.updateAsset(filename, newSource);
              }
            }
          }
        }
      );
    });
  }
}

module.exports = SimpleBannerPlugin;
