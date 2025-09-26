import axios from 'axios';
import dayjs from 'dayjs';
const format = (date, format) => dayjs(date).format(format);

const dateTime = format(new Date(), 'YYYY-MM-DD HH:mm:ss');
console.log('main', dateTime);

axios.get('http://localhost:3000/test').then((res) => console.log(res));
