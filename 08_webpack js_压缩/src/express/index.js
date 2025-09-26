const express = require('express');
const app = express();
const path = require('path');

// 关键配置：优先返回预生成的 .gz 文件
app.get('*.js', (req, res, next) => {
  req.url = req.url + '.gz'; // 映射到.gz文件
  res.set('Content-Encoding', 'gzip');
  res.set('Content-Type', 'application/javascript');
  next();
});

app.use(express.static(path.join(__dirname, '../../dist'))); // 托管dist目录
app.listen(5500, () => console.log('Gzip服务已启动: http://localhost:5500'));
