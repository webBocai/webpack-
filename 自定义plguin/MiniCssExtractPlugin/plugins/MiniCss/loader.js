const path = require('node:path');
const crypto = require('node:crypto');
module.exports = function (sources) {
  console.log('sources', sources);

  const cssSource = sources
    .split('___CSS_LOADER_EXPORT___.push')[1]
    .split('([module.id,')[1]
    .split('export default ___CSS_LOADER_EXPORT___;\n')[0]
    .split(', ""]);')[0]
    .replace(/`/g, '');

  const extname = path.extname(this.resourcePath);
  const basename = path.basename(this.resourcePath, extname);
  const dirname = this.resourcePath.split('src')[1].replace(/\\/g, '/');
  const filePath = path.dirname(dirname);

  const hash = crypto.createHash('md5').update(String(cssSource)).digest('hex').slice(0, 8);
  this.emitFile(`${filePath}/${basename}.${hash}${extname}`, cssSource);
  return sources;
};
