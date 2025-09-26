// postcss.config.js
const { purgeCSSPlugin } = require('@fullhuman/postcss-purgecss');

module.exports = {
  plugins: [
    purgeCSSPlugin({
      // 告诉 PurgeCSS 去哪里找我们用过的类名
      content: [
        './src/**/*.html', // 扫描所有 HTML 文件
        './src/**/*.js', // 同时也可以扫描 JS 文件
      ],
      // defaultExtractor: (content) => content.match(/[\w-/:]+(?<!:)/g) || [],
      // // 设置“安全列表”，保护那些动态添加的、PurgeCSS 找不到的类名
      // safelist: {
      //   greedy: [/^(is|active)-/],
      // },
      // blocklist: ['title'],
      defaultExtractor: (content) => {
        // 这个正则表达式会匹配 HTML/JS/Vue 等文件中的类名
        return content.match(/[\w-/:]+(?<!:)/g) || [];
      },
      extractors: [
        {
          // 指定这个提取器只作用于 .html 文件
          extractor: purgeFromHTML,
          extensions: ['html'],
        },
      ],
    }),
  ],
};
