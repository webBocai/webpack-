const { sources, webpack } = require('webpack');
class FileListPlugin {
  constructor(outpath) {
    this.outpath = outpath || 'file';
  }
  apply(compiler) {
    compiler.hooks.emit.tapAsync('FileListPlugin', (compilation, callback) => {
      let content = '## 本次构建生成 \n';

      for (const filename in compilation.assets) {
        const size = compilation.assets[filename].size();
        content += `文件名称| ${filename}  文件内容大小| ${size} |\n`;
      }
      content += `**webpack版本**: ${compiler.webpack.version}\n`;

      const fileContent = new sources.RawSource(content);
      compilation.emitAsset(`${this.outpath.file}.md`, fileContent);
      callback();
    });
  }
}

module.exports = FileListPlugin;
