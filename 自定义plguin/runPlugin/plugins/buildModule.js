// MyPlugin.js

class MyPlugin {
  apply(compiler) {
    // 第 1 步：挂载到 compilation hook
    compiler.hooks.compilation.tap('MyPlugin', (compilation) => {
      console.log('一个新的 compilation 开始了！');

      // 第 2 步：在这里挂载到 buildModule hook
      // buildModule hook 在触发时会提供 module 对象作为参数
      compilation.hooks.buildModule.tap('MyPlugin', (module) => {
        // 从 module 对象中，我们可以拿到很多信息
        // 其中 module.resource 就包含了模块的完整路径
        console.log(2);

        console.log('Webpack 正在构建:', module.resource);
      });
    });
  }
}

module.exports = MyPlugin;
