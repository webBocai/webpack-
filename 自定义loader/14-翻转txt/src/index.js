import txt from './index.txt';
import png from './assets/d.jpg';
console.log('txt', txt);
console.log('png', png);

const img = document.createElement('img');
img.src = png;
document.body.appendChild(img);
