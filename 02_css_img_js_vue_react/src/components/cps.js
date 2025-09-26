import '@/css/index.css';
import '@/css/index.less';
import w664 from '@/asset/img/w644.jpg';
import text from './index.txt';
import json from './index.json';
const divEle = document.createElement('div');
divEle.textContent = 'Hello World';
divEle.classList.add('content');
document.body.appendChild(divEle);

const title = document.createElement('h1');
title.textContent = '你好我是标题';
title.classList.add('title');
document.body.appendChild(title);

const img = document.createElement('img');
img.src = w664;
document.body.appendChild(img);

const bg = document.createElement('div');
bg.classList.add('bg');
document.body.appendChild(bg);

console.log('text', text);
console.log('json', json);
