const dayjs = require('dayjs');

const format = (date, format) => dayjs(date).format(format);

const dateTime = format(new Date(), 'YYYY-MM-DD');
console.log('time', dateTime);
