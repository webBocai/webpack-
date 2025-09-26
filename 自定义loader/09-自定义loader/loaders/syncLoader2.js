module.exports = function (content, map, meta, test) {
  console.log(content);
  console.log(map);
  console.log(meta);
  console.log(test);

  return `${content}`;
};
