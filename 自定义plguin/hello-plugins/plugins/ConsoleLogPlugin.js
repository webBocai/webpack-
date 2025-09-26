class ConsoleLogPlugin {
  apply(compiler) {
    // compiler.hooks 上挂载着所有可用的钩子
    // run 钩子，在编译器开始读取记录前执行
    compiler.hooks.run.tap('ConsoleLogPlugin', (compilation) => {
      console.log('🚀 Webpack 开始编译...');
    });

    // done 钩子，在编译完成后执行
    compiler.hooks.done.tap('ConsoleLogPlugin', (stats) => {
      console.log('✅ Webpack 编译完成！');
    });
  }
}

module.exports = ConsoleLogPlugin;
