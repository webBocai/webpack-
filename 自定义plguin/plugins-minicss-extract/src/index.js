import { message } from './utils/home';
import './assets/css/index.css';

const div = document.createElement('div');
div.textContent = 'index主页';
div.classList.add('index');
document.body.appendChild(div);
console.log(message);
