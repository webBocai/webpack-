class BuildNotifierPlugin {
  apply(compiler) {
    // 用于记录构建开始的时间
    let startTime;

    // 1. 监听构建的开始（同时兼容 run 和 watchRun）
    // run 钩子用于 'webpack' 命令
    compiler.hooks.run.tap('BuildNotifierPlugin', () => {
      console.log('\n==================================');
      console.log('🚀 一次新的构建已开始...');
      startTime = Date.now();
    });

    // watchRun 钩子用于 'webpack --watch' 命令
    compiler.hooks.watchRun.tap('BuildNotifierPlugin', () => {
      console.log('\n==================================');
      console.log('👀 文件变更，重新构建已开始...');
      startTime = Date.now();
    });

    // 2. 监听构建的结束
    compiler.hooks.done.tap('BuildNotifierPlugin', (stats) => {
      const duration = Date.now() - startTime;

      // stats 对象包含了本次构建的所有信息，比如是否有错误和警告
      if (stats.hasErrors()) {
        // 如果有错误
        const errorCount = stats.compilation.errors.length;
        console.log(`❌ 构建失败！共发现 ${errorCount} 个错误。`);
      } else {
        // 如果没有错误
        console.log(`✅ 构建成功！总耗时: ${duration}ms`);
      }
      console.log('==================================\n');
    });
  }
}

module.exports = BuildNotifierPlugin;
