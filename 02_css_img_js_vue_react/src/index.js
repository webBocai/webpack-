import './components/cps.js';
import { createApp } from 'vue'; // vue
import App from 'page/vue/App'; // vue
import React from 'react'; // react
import ReactDOM from 'react-dom/client'; // react
import { ReactApp } from 'page/react/App'; // react

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const person = new Person('John', 30);

console.log(person);
// vue
const app = createApp(App);
app.mount('#app');
// react
console.log('ReactApp', ReactApp);

ReactDOM.createRoot(document.getElementById('root')).render(<ReactApp />);
