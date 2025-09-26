const babel = require('@babel/core');
module.exports = function (sources) {
  const { code } = babel.transformSync(
    sources,

    {
      presets: ['@babel/preset-env', '@babel/preset-typescript'],
      filename: 'index.ts',
    }
  );

  return code;
};
