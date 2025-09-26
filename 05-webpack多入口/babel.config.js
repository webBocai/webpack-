module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        corejs: 3.41,
        useBuiltIns: 'usage',
      },
    ],
  ],
};
