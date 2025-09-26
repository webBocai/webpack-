const express = require('express');
const app = express();
app.listen(3001, () => {
  console.log('Server is running on port 3001');
});

app.get('/api/users', (req, res) => {
  console.log(req.headers);

  res.json({
    users: ['John', 'Jane', 'Jim'],
  });
});
