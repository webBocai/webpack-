import sayHello from './main.ts';
const str: string = 'hello';
console.log('srt', str);
const arr: number[] = [1, 2, 3];

function sum(a: number, b: number): number {
  return a + b;
}

console.log(sum(1, 2));
console.log('arr', arr);
interface Props {
  sub: typeof sum;
}

const props: Props = {
  sub: (a: number, b: number) => {
    return a - b;
  },
};

console.log(props.sub(1, 2));
sayHello('hello');
