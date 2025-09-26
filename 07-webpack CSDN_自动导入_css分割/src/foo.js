console.log('axios.default', axios.default);

axios.default.get('/api').then((res) => {
  console.log(res);
});
