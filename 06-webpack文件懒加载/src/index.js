import dayjs from 'dayjs';
import axios from 'axios';
import bar from './utils/bar';
import foo from './utils/foo';

const btn1 = document.createElement('button');
const btn2 = document.createElement('button');

btn1.textContent = 'Home';
btn2.textContent = 'Aboute';
document.body.appendChild(btn1);
document.body.appendChild(btn2);

btn1.addEventListener('click', () => {
  import(
    /*webpackChunkName:"home"*/
    /* webpackPrefetch: true*/
    './routes/home'
  );
});

btn2.addEventListener('click', () => {
  import(/*webpackChunkName:"aboute"*/ './routes/aboute').then((res) => {
    console.log('res', res.default.hello());
  });
});

// axios.get('http://www.baidu.com').then((res) => {
//   console.log(res);
// });
console.log(dayjs(new Date()).format('YYYY-MM-DD'));
