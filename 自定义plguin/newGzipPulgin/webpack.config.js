const path = require('node:path');
const FileListPlugin = require('./plugins/FileListPlugin.js');
module.exports = {
  entry: {
    index: './src/index.js',
    main: './src/main.js',
  },
  output: {
    filename: ['name']['ext'],
    path: path.resolve(__dirname, 'dist'),
  },
  plugins: [
    new FileListPlugin({
      file: 'fileContent',
    }),
  ],
};
