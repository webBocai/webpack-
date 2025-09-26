module.exports = function (content) {
  const compilation = this._compilation;

  if (compilation._MY_CSS_PLUGIN_MODULES) {
    compilation._MY_CSS_PLUGIN_MODULES.push({
      identifier: this.resourcePath,
      content: content,
    });
  }
  return `//`;
};
