module.exports = {
  presets: ['@babel/preset-env'],
  plugins: [
    [
      '@vue/babel-plugin-jsx',
      {
        optimize: true,
        transformOn: true,
      },
    ],
  ],
};
