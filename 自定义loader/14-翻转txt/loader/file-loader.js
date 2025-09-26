const path = require('node:path');
const { validate } = require('schema-utils');
const schema = require('../schema/index.json');
const { interpolateName } = require('loader-utils');
// 工具函数，用于从文件名猜测MIME类型 (非常基础的版本)
// 在实际应用中，你可能需要更健壮的库，如 'mime-types'
function getMimeType(resourcePath) {
  const ext = resourcePath.split('.').pop().toLowerCase();
  switch (ext) {
    case 'png':
      return 'image/png';
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    case 'gif':
      return 'image/gif';
    case 'svg':
      return 'image/svg+xml';
    case 'webp':
      return 'image/webp';
    // 可以根据需要添加更多类型
    default:
      return 'application/octet-stream'; // 默认的二进制流类型
  }
}
const getSourcesSize = (sourceLength, unit) => {
  if (unit.toLocaleLowerCase() === 'byte') {
    return sourceLength;
  }
  if (unit.toLocaleLowerCase() === 'kb') {
    return sourceLength / 1024;
  }
  if (unit.toLocaleLowerCase() === 'mb') {
    return Math.ceil(sourceLength / 1024 / 1024);
  }
  if (unit.toLocaleLowerCase() === 'gb') {
    return Math.ceil(sourceLength / 1024 / 1024 / 1024);
  }
  if (unit.toLocaleLowerCase() === 'tb') {
    return Math.ceil(sourceLength / 1024 / 1024 / 1024 / 1024);
  }
  return sourceLength;
};

module.exports = function (sources) {
  const options = this.getOptions();
  options.limtSize = options.limtSize || 1024;
  options.unit = options.unit || 'kb';
  console.log(options);

  const sourceLength = sources.length; // 获取二进制数据长度也就是资源的大小
  // 根据单位进行转换
  const scourceSize = getSourcesSize(sourceLength, options.unit);

  // 校验用户传入的值是否符合
  validate(schema, options);

  if (scourceSize > options.limtSize) {
    const basename = path.basename(this.resourcePath);

    const filename = interpolateName(
      this, // loader 上下文
      options.fileName || basename, // 使用修正后的 fileName
      {
        content: sources, // 把文件内容传进去，用于计算 hash
      }
    );
    const publicPath = `__webpack_public_path__ + ${JSON.stringify(filename)}`;
    this.emitFile(filename, sources);
    return ` module.exports = ${publicPath};`;
  }

  const base64 = Buffer.from(sources).toString('base64');
  const miniType = getMimeType(this.resourcePath);

  const dataUrl = `data:${miniType};base64,${base64}`;

  return `
      module.exports = ${JSON.stringify(dataUrl)};
      `;
};
module.exports.raw = true;
