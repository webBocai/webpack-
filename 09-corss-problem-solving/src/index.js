const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, '../public')));
const allowedOrigins = ['http://localhost:5500', 'http://127.0.0.1:5500'];
app.use('/*splat', (req, res, next) => {
  //允许localhost 5500 访问
  const origin = req.headers.origin;
  console.log('headers', req.headers);

  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  // res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Downlink,Save-Data');
  res.setHeader('Access-Control-Allow-Credentials', true);

  next();
});

app.listen(3000, () => {
  console.log('Server is running on port 5000');
});

app.get('/api/users', (req, res) => {
  res.json({
    users: ['John', 'Jane', 'Jim'],
  });
});
