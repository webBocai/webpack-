const a = false;

if (a) {
  console.log(2);
}

const obj = {
  name: 'obj',
  foo() {
    let layout = Math.random();

    return layout;
  },
};
console.log(obj.foo());
