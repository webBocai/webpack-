class AssetPlugin {
  apply(compiler) {
    const { RawSource } = compiler.webpack.sources;

    const outPathFileName = compiler.options.output.filename;

    compiler.hooks.emit.tapAsync('AssetPlugin', (compilation, callback) => {
      const conent = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Document</title>
        </head>
        <body>
            <script src=${'./' + outPathFileName}></script>
        </body>
        </html>
      `;

      const fileContentSource = new RawSource(conent);
      compilation.emitAsset(
        'index.html', // 使用配置的文件名
        fileContentSource
      );
      callback();
    });
  }
}

module.exports = AssetPlugin;
