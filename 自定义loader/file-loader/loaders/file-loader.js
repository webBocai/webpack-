const path = require('path');
module.exports = function (sources) {
  const filePath = path.join('./', this.resourcePath.split('src')[1]);
  const exit = path.extname(filePath);
  const baseName = path.basename(this.resourcePath, exit);
  const hash = require('crypto').createHash('md5').update(sources).digest('hex').slice(0, 8);

  const newfilePath = filePath.replace(baseName, `${baseName}-${hash}`);
  this.emitFile(newfilePath, sources);

  return `module.exports = "${newfilePath.replace(/\\/g, '/')}";`;
};
module.exports.raw = true;
