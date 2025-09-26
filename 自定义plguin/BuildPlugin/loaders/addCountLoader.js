module.exports = (sources) => {
  const exec = `\n globalThis.c = 10 \n`;

  let newSources = sources.split('\n');
  let index = newSources.findLastIndex((item) => item.includes('import'));
  if (index > -1) {
    newSources.splice(index + 1, 0, exec);
  } else {
    newSources.splice(0, 0, exec);
  }

  newSources = newSources.join('\n');

  return newSources;
};
