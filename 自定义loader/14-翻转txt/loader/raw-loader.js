module.exports = function (sources) {
  const newSources = sources.split('').reverse().join('');
  return `
    module.exports = ${JSON.stringify(newSources)};
    `;
};
