import axios from 'axios';
import image from './asset/img/d.jpg';
import dayjs from 'dayjs';
import './asset/css/test.css';
import './foo.js';
import _ from 'lodash';

const div = document.createElement('div');
// const img = document.createElement('img');
const span = document.createElement('span');
const span1 = document.createElement('span');
// img.src = image;
// div.appendChild(img);
document.body.appendChild(div);
span.textContent = 'hello world';
span.classList.add('title');
span1.textContent = 'hello chunk';
span1.classList.add('content');
// div.appendChild(span1);
div.appendChild(span);
const obj = {
  name: 'zhangsan',
  age: 18,
};

console.log(dayjs().format('YYYY-MM-DD'));
const deepObj = _.cloneDeep(obj);
deepObj.age = 20;
console.log('obj', obj);

console.log('deepObj', deepObj);

const button = document.createElement('button');
button.textContent = 'click';
button.addEventListener('click', () => {
  import(/* webpackChunkName: 'content' */ './asset/css/content.css');
});
document.body.appendChild(button);
