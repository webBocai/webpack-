// import './components/cps.js';
import { createApp } from 'vue';
import React from 'react';
import App from 'page/vue/App';
import ReactDOM from 'react-dom/client';
import { ReactApp } from 'page/react/App';
import './utils/index';
const b = require('./components/aa');
console.log('a', b.a);

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const person = new Person('John', 30);

console.log(person);

const app = createApp(App);
app.mount('#app');

ReactDOM.createRoot(document.getElementById('root')).render(<ReactApp />);
if (module.hot) {
  module.hot.accept('./utils/index.js', () => {
    console.log('热更新');
  });
}
