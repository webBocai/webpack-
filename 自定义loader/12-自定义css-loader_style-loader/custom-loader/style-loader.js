// pure-style-loader.js
module.exports = function (content) {
  return `
    const content = ${JSON.stringify(content)};
    const style = document.createElement('style');
    style.innerHTML = content;
    document.head.appendChild(style);
  `;
};

// module.exports.pitch = function (remainingRequest) {
//   console.log('remainingRequest', remainingRequest);

//   // 通过require创建对CSS模块的引用
//   return `
//     const content = require(${JSON.stringify('-!' + remainingRequest)});
//     const style = document.createElement('style');
//     style.innerHTML = content;
//     document.head.appendChild(style);
//   `;
// };
