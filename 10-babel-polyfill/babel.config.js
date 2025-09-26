module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        targets: '> 0.01%,last 2 versions,not dead',
        useBuiltIns: 'usage',
        corejs: 3,
        // // 添加这一行，强制将模块转换为 CommonJS 格式
        // modules: 'commonjs',
      },
    ],
    '@babel/preset-typescript',
  ],
};
