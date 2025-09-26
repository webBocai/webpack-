const zlib = require('node:zlib');

const { Compilation, sources } = require('webpack');

class GizpPlugin {
  apply(compiler) {
    compiler.hooks.compilation.tap('SourcePathPlugin', (compilation) => {
      // 步骤1：监听 processAssets 钩子
      compilation.hooks.processAssets.tapAsync(
        {
          name: 'SourcePathPlugin',
          // 选择一个合适的阶段，比如在 Gzip 压缩等优化阶段
          stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE,
        },
        (assets, callback) => {
          // console.log('开始查找文件源路径...', assets);
          const assetsToCompress = Object.keys(assets).filter((fileName) => {
            return /\.(js|css)$/i.test(fileName);
          });
          const compressionPromises = assetsToCompress.map((fileName) => {
            return new Promise((resolve, reject) => {
              const source = assets[fileName].source(); // 获取文件内容的 Buffer
              console.log(assets[fileName]);

              zlib.gzip(source, (err, compressedBuffer) => {
                if (err) {
                  return reject(err);
                }
                const newFileName = `${fileName}.gz`;
                assets[newFileName] = new sources.RawSource(compressedBuffer);
                // 在这里，我们拿到了压缩后的 Buffer: compressedBuffer
                // TODO: 下一步，就是把它添加回 assets 对象

                resolve();
              });
            });
          });

          // 3. 等待所有压缩任务完成
          Promise.all(compressionPromises)
            .then(() => callback()) // 成功后，告诉 Webpack 继续
            .catch((error) => callback(error)); // 失败后，把错误信息告诉 Webpack
        }
      );
    });
  }
}
module.exports = GizpPlugin;
