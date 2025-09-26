import { bar, foo } from './utils/index';
import './asset/css/test.css';
import png from './asset/1.png';
const bar = function (num1, num2) {
  console.log('arguments', arguments[0]);
};
bar(1, 2, 3, 4, 5);

const foo1 = ({ a = 1, b = 2, c = 3 } = {}) => {
  console.log(a, b, c);
};
while (false) {
  console.log('2222');
}

export const a = 222;
const div = document.createElement('div');
div.classList.add('title');
div.textContent = '你好';
document.body.appendChild(div);
const img = document.createElement('img');
img.src = png;
document.body.appendChild(img);
add(10, 20);
foo();

// const a = false;
// if (a) {
//   console.log(2);
// }
// const obj = {
//   name: 'obj',
//   foo: function () {
//     let layout = Math.random();
//     return layout;
//   },
// };
// obj.foo();
// console.log(obj.name);
