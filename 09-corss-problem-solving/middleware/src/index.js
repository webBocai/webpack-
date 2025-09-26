const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, '../public')));

app.use(
  '/api',
  createProxyMiddleware({
    target: 'http://localhost:3000/api',
    changeOrigin: true,
  })
);
app.listen(5738, () => {
  console.log('Server is running on port 5738');
});
