module.exports = {
  plugins: [
    require('cssnano')({
      // 这个 `['default', { ... }]` 语法是用来覆盖预设中默认配置的
      preset: [
        'default',
        {
          cssDeclarationSorter: {
            order: 'smacss',
          },
        },
      ],
    }),
  ],
};
