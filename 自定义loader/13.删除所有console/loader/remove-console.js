module.exports = function (sources) {
  const options = this.getOptions() || {};

  let result = sources;
  if (!Object.keys(options).length) {
    result = sources.replace(/console\.\w+\s*\(.*?\)\s*;?/g, '');
    return result;
  }
  let preStr = [];
  for (const key in options) {
    if (options[key]) {
      preStr.push(key);
    }
  }
  preStr = preStr.join('|');
  const pattern = new RegExp(`console\\.(${preStr})\\s*\\(.*?\\)\\s*;?`, 'g');
  result = sources.replace(pattern, '');

  return result;
};
