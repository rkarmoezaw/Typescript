function hello() {
  console.log('hello');
}

type callback = () => void;

function delayCallback(callback: callback) {
  setTimeout(callback, 1000);
}

delayCallback(hello);

const add = (x: number, y: number): number => x + y;
const sub = (x: number, y: number): number => x - y;

type BinaryFun = (x: number, y: number) => number;

let fun: BinaryFun = add;

console.log(add(2, 3));
fun = sub;
console.log(sub(3, 5));
