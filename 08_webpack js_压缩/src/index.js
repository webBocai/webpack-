import { bar, foo } from './utils/index';
import './asset/css/test.css';
// import './utils/lyrc.js';
bar();
foo();
// window.total = window.add + 1;

const div = document.createElement('div');
div.textContent = '你好';
div.className = 'title';
document.body.appendChild(div);
