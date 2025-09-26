const { Marked } = require('marked');
const { markedHighlight } = require('marked-highlight');
const hljs = require('highlight.js');

const markedInstance = new Marked(
  markedHighlight({
    highlight: function (code, lang) {
      const language = hljs.getLanguage(lang) ? lang : 'plaintext';
      return hljs.highlight(code, { language }).value;
    },
  })
);

module.exports = function (content) {
  const htmlString = markedInstance.parse(content);
  const moduleCode = `module.exports = ${JSON.stringify(htmlString)};`;
  return moduleCode;
};

/***
 *   marked 7.05做法
 * const { marked } = require('marked');
const hls = require('highlight.js');
module.exports = function (content) {
  console.log('marked', marked);

  marked.setOptions({
    highlight: function (code, lang) {
      const value = hls.highlight(lang, code).value;
      return value;
    },
  });
  const htmlString = marked(content);
  const moduleCode = `module.exports = ${JSON.stringify(htmlString)};`;

  return moduleCode;
};
 * 
 */
